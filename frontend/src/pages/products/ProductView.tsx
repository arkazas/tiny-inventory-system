import { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { productApi } from '../../services/api';

interface Product {
  id: string;
  name: string;
  category: string;
  price: number;
  quantity: number;
  status: string;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

function ProductView() {
  const { storeId, id } = useParams<{ storeId: string; id: string }>();
  const navigate = useNavigate();
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (storeId && id) fetchProduct();
  }, [storeId, id]);

  const fetchProduct = async () => {
    try {
      setLoading(true);
      const response = await productApi.getById(storeId!, id!);
      setProduct(response.data.result);
      setError(null);
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to fetch product');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    if (!window.confirm('Are you sure you want to delete this product?')) return;

    try {
      await productApi.delete(storeId!, id!);
      navigate(`/stores/${storeId}/products`);
    } catch (err: any) {
      alert(err.response?.data?.message || 'Failed to delete product');
    }
  };

  if (loading) return <div className="loading">Loading product...</div>;
  if (error) return <div className="error">{error}</div>;
  if (!product) return <div className="error">Product not found</div>;

  return (
    <div>
      <div className="page-header">
        <h1 className="page-title">{product.name}</h1>
        <div style={{ display: 'flex', gap: '1rem' }}>
          <Link to={`/stores/${storeId}/products/${id}/edit`} className="btn btn-primary">
            Edit
          </Link>
          <button onClick={handleDelete} className="btn btn-danger">
            Delete
          </button>
          <Link to={`/stores/${storeId}/products`} className="btn btn-secondary">
            Back to Products
          </Link>
        </div>
      </div>

      <div className="card">
        <h2>Product Details</h2>
        <div style={{ marginTop: '1.5rem' }}>
          <div className="form-group">
            <strong>ID:</strong> {product.id}
          </div>
          <div className="form-group">
            <strong>Name:</strong> {product.name}
          </div>
          <div className="form-group">
            <strong>Category:</strong> {product.category}
          </div>
          <div className="form-group">
            <strong>Price:</strong> ${product.price.toFixed(2)}
          </div>
          <div className="form-group">
            <strong>Quantity:</strong> {product.quantity}
          </div>
          <div className="form-group">
            <strong>Status:</strong> {product.status}
          </div>
          <div className="form-group">
            <strong>Active:</strong> {product.isActive ? 'Yes' : 'No'}
          </div>
          <div className="form-group">
            <strong>Created:</strong> {new Date(product.createdAt).toLocaleString()}
          </div>
          <div className="form-group">
            <strong>Updated:</strong> {new Date(product.updatedAt).toLocaleString()}
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProductView;
