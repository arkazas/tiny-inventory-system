import { Link } from 'react-router-dom';

function NotFound() {
  return (
    <div className="card" style={{ textAlign: 'center', padding: '3rem 2rem', maxWidth: '480px', margin: '4rem auto' }}>
      <h1 style={{ fontSize: '4rem', color: '#95a5a6', marginBottom: '0.5rem' }}>404</h1>
      <h2 style={{ fontSize: '1.5rem', color: '#2c3e50', marginBottom: '1rem' }}>Page not found</h2>
      <p style={{ color: '#7f8c8d', marginBottom: '2rem' }}>
        The page you’re looking for doesn’t exist or has been moved.
      </p>
      <Link to="/stores" className="btn btn-primary">
        Go to Stores
      </Link>
    </div>
  );
}

export default NotFound;
