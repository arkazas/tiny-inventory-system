import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { storeApi } from '../../services/api';

interface Analytics {
  storeId: string;
  totalProducts: number;
  inventoryValue: number;
  lowStock: Array<{
    productId: string;
    name: string;
    quantity: number;
  }>;
}

function StoreAnalytics() {
  const { id } = useParams<{ id: string }>();
  const [analytics, setAnalytics] = useState<Analytics | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [threshold, setThreshold] = useState(100);

  useEffect(() => {
    if (id) fetchAnalytics();
  }, [id, threshold]);

  const fetchAnalytics = async () => {
    try {
      setLoading(true);
      const response = await storeApi.getAnalytics(id!, threshold);
      setAnalytics(response.data);
      setError(null);
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to fetch analytics');
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div className="loading">Loading analytics...</div>;
  if (error) return <div className="error">{error}</div>;
  if (!analytics) return <div className="error">Analytics not found</div>;

  return (
    <div>
      <div className="page-header">
        <h1 className="page-title">Store Analytics</h1>
        <Link to={`/stores/${id}`} className="btn btn-secondary">
          Back to Store
        </Link>
      </div>

      <div className="card" style={{ marginBottom: '2rem' }}>
        <div className="form-group">
          <label className="form-label">Low Stock Threshold</label>
          <input
            type="number"
            value={threshold}
            onChange={(e) => setThreshold(parseInt(e.target.value, 10) || 100)}
            min="0"
            className="form-input"
            style={{ width: '200px' }}
          />
        </div>
      </div>

      <div className="card">
        <h2>Overview</h2>
        <div style={{ marginTop: '1.5rem', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1.5rem' }}>
          <div>
            <strong>Total Products:</strong>
            <div style={{ fontSize: '2rem', fontWeight: 'bold', color: '#3498db' }}>
              {analytics.totalProducts}
            </div>
          </div>
          <div>
            <strong>Inventory Value:</strong>
            <div style={{ fontSize: '2rem', fontWeight: 'bold', color: '#27ae60' }}>
              {new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(analytics.inventoryValue)}
            </div>
          </div>
          <div>
            <strong>Low Stock Items:</strong>
            <div style={{ fontSize: '2rem', fontWeight: 'bold', color: '#e74c3c' }}>
              {analytics.lowStock.length}
            </div>
          </div>
        </div>
      </div>

      {analytics.lowStock.length > 0 && (
        <div className="card">
          <h2>Low Stock Products</h2>
          <table className="table" style={{ marginTop: '1rem' }}>
            <thead>
              <tr>
                <th>Product Name</th>
                <th>Quantity</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {analytics.lowStock.map((item) => (
                <tr key={item.productId}>
                  <td>{item.name}</td>
                  <td>{item.quantity}</td>
                  <td>
                    <Link
                      to={`/stores/${id}/products/${item.productId}`}
                      className="btn btn-secondary"
                      style={{ padding: '0.5rem 1rem', fontSize: '0.875rem' }}
                    >
                      View
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default StoreAnalytics;
