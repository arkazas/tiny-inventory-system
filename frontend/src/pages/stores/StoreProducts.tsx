import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { productApi } from '../../services/api';

interface Product {
  id: string;
  name: string;
  category: string;
  price: number;
  quantity: number;
  status: string;
  isActive: boolean;
}

function StoreProducts() {
  const { id: storeId } = useParams<{ id: string }>();
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (storeId) fetchProducts();
  }, [storeId]);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const response = await productApi.getByStore(storeId!);
      setProducts(response.data.result.products || []);
      setError(null);
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to fetch products');
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div className="loading">Loading products...</div>;
  if (error) return <div className="error">{error}</div>;

  return (
    <div>
      <div className="page-header">
        <h1 className="page-title">Store Products</h1>
        <div style={{ display: 'flex', gap: '1rem' }}>
          <Link to={`/stores/${storeId}/products/new`} className="btn btn-primary">
            Add Product
          </Link>
          <Link to={`/stores/${storeId}/products`} className="btn btn-primary">
            View All with Filters
          </Link>
          <Link to={`/stores/${storeId}`} className="btn btn-secondary">
            Back to Store
          </Link>
        </div>
      </div>

      <div className="card">
        <table className="table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Category</th>
              <th>Price</th>
              <th>Quantity</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {products.length === 0 ? (
              <tr>
                <td colSpan={6} style={{ textAlign: 'center' }}>
                  No products found
                </td>
              </tr>
            ) : (
              products.map((product) => (
                <tr key={product.id}>
                  <td>
                    <Link to={`/stores/${storeId}/products/${product.id}`}>
                      {product.name}
                    </Link>
                  </td>
                  <td>{product.category}</td>
                  <td>${product.price.toFixed(2)}</td>
                  <td>{product.quantity}</td>
                  <td>{product.status}</td>
                  <td>
                    <div className="actions">
                      <Link
                        to={`/stores/${storeId}/products/${product.id}`}
                        className="btn btn-secondary"
                        style={{ padding: '0.5rem 1rem', fontSize: '0.875rem' }}
                      >
                        View
                      </Link>
                      <Link
                        to={`/stores/${storeId}/products/${product.id}/edit`}
                        className="btn btn-primary"
                        style={{ padding: '0.5rem 1rem', fontSize: '0.875rem' }}
                      >
                        Edit
                      </Link>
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

export default StoreProducts;
