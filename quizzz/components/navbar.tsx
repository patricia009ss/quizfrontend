
import Link from 'next/link'

export default function Navbar() {
return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-primary shadow-sm">
        <div className="container">
        <Link className="navbar-brand fw-bold fs-4" href="/">
            📚 My Library
        </Link>
        <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarNav"
            aria-controls="navbarNav"
            aria-expanded="false"
            aria-label="Toggle navigation"
        >
            <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="navbarNav">
            <ul className="navbar-nav ms-auto">
            <li className="nav-item">
                <Link className="nav-link active" href="/">
                Home
            </Link>
            </li>
            <li className="nav-item">
                <Link className="nav-link" href="/explore">
                Explore Books
            </Link>
            </li>
        </ul>
        </div>
    </div>
    </nav>
)
}