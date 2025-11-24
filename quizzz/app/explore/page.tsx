// Lokasi: quizzz/src/app/explore/page.tsx
// Halaman Explore untuk fetch data dari Google Books API (External API)

'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001/api'

interface GoogleBook {
  id: string
  volumeInfo: {
    title: string
    authors?: string[]
    description?: string
    imageLinks?: {
      thumbnail: string
    }
    publishedDate?: string
  }
}

export default function ExplorePage() {
  const router = useRouter()
  const [books, setBooks] = useState<GoogleBook[]>([])
  const [loading, setLoading] = useState(true)
  const [searchQuery, setSearchQuery] = useState('programming')
  const [error, setError] = useState('')

  const fetchBooks = async (query: string) => {
    setLoading(true)
    setError('')
    
    try {
      const response = await fetch(
        `https://www.googleapis.com/books/v1/volumes?q=${encodeURIComponent(query)}&maxResults=12`
      )
      
      if (!response.ok) {
        throw new Error('Failed to fetch books')
      }

      const data = await response.json()
      setBooks(data.items || [])
    } catch (err) {
      setError('Failed to load books from Google Books API')
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchBooks(searchQuery)
  }, [])

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    if (searchQuery.trim()) {
      fetchBooks(searchQuery)
    }
  }

  const addToLibrary = async (book: GoogleBook) => {
    const bookData = {
      title: book.volumeInfo.title,
      author: book.volumeInfo.authors?.join(', ') || 'Unknown Author',
      description: book.volumeInfo.description || '',
      coverImage: book.volumeInfo.imageLinks?.thumbnail || '',
      year: book.volumeInfo.publishedDate 
        ? parseInt(book.volumeInfo.publishedDate.substring(0, 4))
        : null
    }

    try {
      const response = await fetch(`${API_URL}/books`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(bookData)
      })

      if (response.ok) {
        alert('Book added to your library!')
        router.push('/')
      } else {
        alert('Failed to add book')
      }
    } catch (err) {
      alert('Error adding book to library')
    }
  }

  return (
    <div>
      <div className="mb-4">
        <h1 className="display-6 mb-3">
          🔍 Explore Books
        </h1>
        <p className="text-muted">
          Search and discover books from Google Books API to add to your library
        </p>
      </div>

      {/* Search Form */}
      <div className="card shadow-sm mb-4">
        <div className="card-body">
          <form onSubmit={handleSearch}>
            <div className="input-group input-group-lg">
              <input
                type="text"
                className="form-control"
                placeholder="Search books by title, author, or topic..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              <button 
                className="btn btn-primary" 
                type="submit"
                disabled={loading}
              >
                {loading ? (
                  <span className="spinner-border spinner-border-sm" role="status" aria-hidden="true"></span>
                ) : (
                  <i className="bi bi-search"></i>
                )}
                {' '}Search
              </button>
            </div>
          </form>
        </div>
      </div>

      {/* Error Alert */}
      {error && (
        <div className="alert alert-danger" role="alert">
          {error}
        </div>
      )}

      {/* Loading State */}
      {loading && (
        <div className="text-center py-5">
          <div className="spinner-border text-primary" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
          <p className="mt-3 text-muted">Loading books...</p>
        </div>
      )}

      {/* Books Grid */}
      {!loading && books.length > 0 && (
        <div className="row row-cols-1 row-cols-md-3 row-cols-lg-4 g-4">
          {books.map((book) => (
            <div key={book.id} className="col">
              <div className="card h-100 shadow-sm">
                {book.volumeInfo.imageLinks?.thumbnail && (
                  <img
                    src={book.volumeInfo.imageLinks.thumbnail}
                    className="card-img-top"
                    alt={book.volumeInfo.title}
                    style={{ height: '250px', objectFit: 'cover' }}
                  />
                )}
                <div className="card-body d-flex flex-column">
                  <h6 className="card-title" style={{ 
                    minHeight: '48px',
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                    display: '-webkit-box',
                    WebkitLineClamp: 2,
                    WebkitBoxOrient: 'vertical'
                  }}>
                    {book.volumeInfo.title}
                  </h6>
                  <p className="card-text text-muted small mb-2">
                    {book.volumeInfo.authors?.join(', ') || 'Unknown Author'}
                  </p>
                  {book.volumeInfo.publishedDate && (
                    <p className="card-text mb-3">
                      <small className="text-muted">
                        {book.volumeInfo.publishedDate.substring(0, 4)}
                      </small>
                    </p>
                  )}
                  <button
                    onClick={() => addToLibrary(book)}
                    className="btn btn-sm btn-primary mt-auto"
                  >
                    <i className="bi bi-plus-circle"></i> Add to Library
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* No Results */}
      {!loading && books.length === 0 && !error && (
        <div className="alert alert-info text-center" role="alert">
          <h4 className="alert-heading">No books found</h4>
          <p className="mb-0">Try searching with different keywords</p>
        </div>
      )}
    </div>
  )
}