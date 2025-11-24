
'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001/api'

interface BookFormProps {
bookId?: number
initialData?: {
    title: string
    author: string
    description?: string | null
    coverImage?: string | null
    year?: number | null
    }
    onBookAdded?: () => void
}

export default function BookForm({ bookId, initialData, onBookAdded }: BookFormProps) {
const router = useRouter()
const [formData, setFormData] = useState({
    title: initialData?.title || '',
    author: initialData?.author || '',
    description: initialData?.description || '',
    coverImage: initialData?.coverImage || '',
    year: initialData?.year || ''
})
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState('')

useEffect(() => {
    if (initialData) {
        setFormData({
        title: initialData.title,
        author: initialData.author,
        description: initialData.description || '',
        coverImage: initialData.coverImage || '',
        year: initialData.year || ''
        })
    }
}, [initialData])

const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError('')

    try {
        const url = bookId ? `${API_URL}/books/${bookId}` : `${API_URL}/books`
        const method = bookId ? 'PUT' : 'POST'

    const response = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
    })

    if (response.ok) {
        if (bookId) {
          // Update: refresh data di halaman detail
            if (onBookAdded) onBookAdded()
        } else {
          // Create: reset form dan refresh list
        setFormData({
            title: '',
            author: '',
            description: '',
            coverImage: '',
            year: ''
        })
        if (onBookAdded) onBookAdded()
        }
    } else {
        const data = await response.json()
        setError(data.error || 'Failed to save book')
    }
    } catch (err) {
        setError('Error saving book')
    } finally {
        setLoading(false)
    }
}

const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
) => {
    setFormData({
        ...formData,
        [e.target.name]: e.target.value
    })
}

return (
    <div className="card shadow-sm">
        <div className="card-body">
        <h3 className="card-title mb-4">
            {bookId ? 'Edit Book' : 'Add New Book'}
        </h3>
        
        {error && (
            <div className="alert alert-danger" role="alert">
            {error}
            </div>
        )}

        <form onSubmit={handleSubmit}>
        <div className="mb-3">
            <label htmlFor="title" className="form-label">
                Title <span className="text-danger">*</span>
            </label>
            <input
                type="text"
                className="form-control"
                id="title"
                name="title"
                value={formData.title}
                onChange={handleChange}
                required
                placeholder="Enter book title"
            />
        </div>

        <div className="mb-3">
            <label htmlFor="author" className="form-label">
                Author <span className="text-danger">*</span>
            </label>
            <input
                type="text"
                className="form-control"
                id="author"
                name="author"
                value={formData.author}
                onChange={handleChange}
                required
                placeholder="Enter author name"
            />
        </div>

        <div className="mb-3">
            <label htmlFor="description" className="form-label">
                Description
            </label>
            <textarea
                className="form-control"
                id="description"
                name="description"
                rows={3}
                value={formData.description}
                onChange={handleChange}
                placeholder="Enter book description"
            />
        </div>

        <div className="mb-3">
            <label htmlFor="coverImage" className="form-label">
                Cover Image URL
            </label>
            <input
                type="url"
                className="form-control"
                id="coverImage"
                name="coverImage"
                value={formData.coverImage}
                onChange={handleChange}
                placeholder="https://example.com/image.jpg"
            />
        </div>

        <div className="mb-3">
            <label htmlFor="year" className="form-label">
                Publication Year
            </label>
            <input
                type="number"
                className="form-control"
                id="year"
                name="year"
                value={formData.year}
                onChange={handleChange}
                placeholder="2024"
                min="1000"
                max="2100"
            />
        </div>

        <div className="d-grid gap-2">
            <button 
                type="submit" 
                className="btn btn-primary"
                disabled={loading}
            >
            {loading ? (
                <>
                    <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                    Saving...
                </>
            ) : (
                bookId ? 'Update Book' : 'Add Book'
            )}
            </button>
        </div>
        </form>
    </div>
    </div>
)
}