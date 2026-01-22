import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { storeApi } from '../../services/api';

interface Store {
  id: string;
  name: string;
  location: string;
  status: string;
  isActive: boolean;
  productCount?: number;
  createdAt: string;
}

function StoreList() {
  const [stores, setStores] = useState<Store[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchStores();
  }, []);

  const fetchStores = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await storeApi.getAll();
      setStores(response.data.result || []);
    } catch (err: any) {
      const errorMessage = err.response?.data?.message || err.message || 'Failed to fetch stores';
      setError(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm('Are you sure you want to delete this store?')) return;

    try {
      await storeApi.delete(id);
      fetchStores();
    } catch (err: any) {
      alert(err.response?.data?.message || 'Failed to delete store');
    }
  };

  if (loading) {
    return (
      <div className="loading">
        <p>Loading stores...</p>
        <p style={{ fontSize: '0.875rem', color: '#666', marginTop: '0.5rem' }}>
          If this takes too long, check that the backend is running on http://localhost:3001
        </p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="error">
        <h2>Error loading stores</h2>
        <p>{error}</p>
        <button onClick={fetchStores} className="btn btn-primary" style={{ marginTop: '1rem' }}>
          Retry
        </button>
        <p style={{ fontSize: '0.875rem', marginTop: '1rem' }}>
          Make sure the backend is running: <code>npm run dev:backend</code>
        </p>
      </div>
    );
  }

  return (
    <div>
      <div className="page-header">
        <h1 className="page-title">Stores</h1>
        <Link to="/stores/new" className="btn btn-primary">
          Create New Store
        </Link>
      </div>

      <div className="card">
        <table className="table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Location</th>
              <th>Status</th>
              <th>Active</th>
              <th>Products</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {stores.length === 0 ? (
              <tr>
                <td colSpan={6} style={{ textAlign: 'center' }}>
                  No stores found. <Link to="/stores/new">Create your first store</Link>
                </td>
              </tr>
            ) : (
              stores.map((store) => (
                <tr key={store.id}>
                  <td>
                    <Link to={`/stores/${store.id}`}>{store.name}</Link>
                  </td>
                  <td>{store.location}</td>
                  <td>{store.status}</td>
                  <td>{store.isActive ? 'Yes' : 'No'}</td>
                  <td>
                    <Link to={`/stores/${store.id}/products`}>
                      {store.productCount ?? 0}
                    </Link>
                  </td>
                  <td>
                    <div className="actions">
                      <Link to={`/stores/${store.id}`} className="btn btn-secondary" style={{ padding: '0.5rem 1rem', fontSize: '0.875rem' }}>
                        View
                      </Link>
                      <Link to={`/stores/${store.id}/edit`} className="btn btn-primary" style={{ padding: '0.5rem 1rem', fontSize: '0.875rem' }}>
                        Edit
                      </Link>
                      <button
                        onClick={() => handleDelete(store.id)}
                        className="btn btn-danger"
                        style={{ padding: '0.5rem 1rem', fontSize: '0.875rem' }}
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default StoreList;
