// Lokasi: src/app/not-found.tsx
// Halaman custom untuk error 404 dengan desain menarik

import Link from 'next/link'

export default function NotFound() {
return (
    <div className="container">
    <div className="row min-vh-100 align-items-center justify-content-center">
        <div className="col-md-6 text-center">
        <div className="mb-4">
            <h1 className="display-1 fw-bold text-primary">404</h1>
            <h2 className="mb-3">Page Not Found</h2>
            <p className="text-muted mb-4">
                Oops! The page you're looking for doesn't exist. 
                It might have been removed or the URL might be incorrect.
            </p>
        </div>

        <div className="d-flex gap-3 justify-content-center">
            <Link href="/" className="btn btn-primary btn-lg">
                <i className="bi bi-house-door"></i> Go Home
            </Link>
            <Link href="/explore" className="btn btn-outline-primary btn-lg">
                <i className="bi bi-search"></i> Explore Books
            </Link>
        </div>

        <div className="mt-5">
            <p className="text-muted small">
                📚 Looking for a specific book? Try searching from the home page.
            </p>
        </div>
        </div>
    </div>
    </div>
)
}