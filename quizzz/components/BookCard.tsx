
'use client'

import Link from 'next/link'

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001/api'

interface BookCardProps {
book: {
    id: number
    title: string
    author: string
    description?: string | null
    coverImage?: string | null
    year?: number | null
}
    onBookDeleted?: () => void
}

export default function BookCard({ book, onBookDeleted }: BookCardProps) {
const handleDelete = async () => {
    if (!confirm(`Are you sure you want to delete "${book.title}"?`)) {
        return
    }

    try {
        const response = await fetch(`${API_URL}/books/${book.id}`, {
        method: 'DELETE'
    })

    if (response.ok) {
        if (onBookDeleted) onBookDeleted()
    } else {
        alert('Failed to delete book')
    }
    } catch (error) {
        alert('Error deleting book')
    }
}

return (
    <div className="card h-100 shadow-sm">
    {book.coverImage && (
        <img
            src={book.coverImage}
            className="card-img-top"
            alt={book.title}
            style={{ 
            height: '300px', 
            objectFit: 'cover',
            backgroundColor: '#f8f9fa'
        }}
            onError={(e) => {
            e.currentTarget.src = 'https://via.placeholder.com/300x400?text=No+Image'
            }}
        />
    )}
    <div className="card-body d-flex flex-column">
        <h5 className="card-title text-truncate" title={book.title}>
            {book.title}
        </h5>
        <h6 className="card-subtitle mb-2 text-muted">
            by {book.author}
        </h6>
        {book.year && (
            <p className="card-text mb-2">
            <small className="text-muted">
                <i className="bi bi-calendar"></i> {book.year}
            </small>
            </p>
        )}
        {book.description && (
            <p className="card-text flex-grow-1 text-muted small">
            {book.description.length > 120 
                ? book.description.substring(0, 120) + '...'
                : book.description
            }
            </p>
        )}
        <div className="mt-auto pt-3 d-flex gap-2">
        <Link 
            href={`/books/${book.id}`}
            className="btn btn-sm btn-primary flex-grow-1"
        >
            View Details
        </Link>
        <button
            onClick={handleDelete}
            className="btn btn-sm btn-outline-danger"
            title="Delete book"
        >
            <i className="bi bi-trash"></i> Delete
        </button>
        </div>
    </div>
    </div>
)
}