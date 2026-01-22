import { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { storeApi } from '../../services/api';

interface Store {
  id: string;
  name: string;
  location: string;
  status: string;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

function StoreView() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [store, setStore] = useState<Store | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (id) fetchStore();
  }, [id]);

  const fetchStore = async () => {
    try {
      setLoading(true);
      const response = await storeApi.getById(id!);
      setStore(response.data.result);
      setError(null);
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to fetch store');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    if (!window.confirm('Are you sure you want to delete this store?')) return;

    try {
      await storeApi.delete(id!);
      navigate('/stores');
    } catch (err: any) {
      alert(err.response?.data?.message || 'Failed to delete store');
    }
  };

  if (loading) return <div className="loading">Loading store...</div>;
  if (error) return <div className="error">{error}</div>;
  if (!store) return <div className="error">Store not found</div>;

  return (
    <div>
      <div className="page-header">
        <h1 className="page-title">{store.name}</h1>
        <div style={{ display: 'flex', gap: '1rem' }}>
          <Link to={`/stores/${id}/products`} className="btn btn-primary">
            View Products
          </Link>
          <Link to={`/stores/${id}/analytics`} className="btn btn-primary">
            View Analytics
          </Link>
          <Link to={`/stores/${id}/edit`} className="btn btn-secondary">
            Edit
          </Link>
          <button onClick={handleDelete} className="btn btn-danger">
            Delete
          </button>
          <Link to="/stores" className="btn btn-secondary">
            Back to List
          </Link>
        </div>
      </div>

      <div className="card">
        <h2>Store Details</h2>
        <div style={{ marginTop: '1.5rem' }}>
          <div className="form-group">
            <strong>ID:</strong> {store.id}
          </div>
          <div className="form-group">
            <strong>Name:</strong> {store.name}
          </div>
          <div className="form-group">
            <strong>Location:</strong> {store.location}
          </div>
          <div className="form-group">
            <strong>Status:</strong> {store.status}
          </div>
          <div className="form-group">
            <strong>Active:</strong> {store.isActive ? 'Yes' : 'No'}
          </div>
          <div className="form-group">
            <strong>Created:</strong> {new Date(store.createdAt).toLocaleString()}
          </div>
          <div className="form-group">
            <strong>Updated:</strong> {new Date(store.updatedAt).toLocaleString()}
          </div>
        </div>
      </div>
    </div>
  );
}

export default StoreView;
