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

interface Pagination {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
  hasNextPage: boolean;
  hasPreviousPage: boolean;
}

function ProductList() {
  const { storeId } = useParams<{ storeId: string }>();
  const [products, setProducts] = useState<Product[]>([]);
  const [pagination, setPagination] = useState<Pagination | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Filters
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(10);
  const [category, setCategory] = useState('');
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');
  const [minPriceDraft, setMinPriceDraft] = useState('');
  const [maxPriceDraft, setMaxPriceDraft] = useState('');
  const [priceFilterError, setPriceFilterError] = useState<string | null>(null);
  const [sortBy, setSortBy] = useState('createdAt');
  const [sortOrder, setSortOrder] = useState<'ASC' | 'DESC'>('DESC');

  const commitPriceFilters = () => {
    setPriceFilterError(null);
    const min = minPriceDraft.trim();
    const max = maxPriceDraft.trim();
    if (min && max) {
      const minNum = parseFloat(min);
      const maxNum = parseFloat(max);
      if (Number.isNaN(minNum) || Number.isNaN(maxNum)) return;
      if (minNum > maxNum) {
        setPriceFilterError('Min price cannot be higher than max price');
        return;
      }
    }
    setMinPrice(min);
    setMaxPrice(max);
    setPage(1);
  };

  // Dynamic category options for dropdown
  const [categories, setCategories] = useState<string[]>([]);
  const [categoriesLoading, setCategoriesLoading] = useState(false);

  useEffect(() => {
    if (storeId) fetchProducts();
  }, [storeId, page, limit, category, minPrice, maxPrice, sortBy, sortOrder]);

  useEffect(() => {
    if (storeId) fetchCategories();
  }, [storeId]);

  const fetchCategories = async () => {
    if (!storeId) return;
    try {
      setCategoriesLoading(true);
      const res = await productApi.getCategories(storeId);
      setCategories(res.data.result ?? []);
    } catch {
      setCategories([]);
    } finally {
      setCategoriesLoading(false);
    }
  };

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const params: any = {
        page: page.toString(),
        limit: limit.toString(),
        sortBy,
        sortOrder,
      };
      if (category) params.category = category;
      if (minPrice) params.minPrice = minPrice;
      if (maxPrice) params.maxPrice = maxPrice;

      const response = await productApi.getByStore(storeId!, params);
      setProducts(response.data.result.products || []);
      setPagination(response.data.result.pagination);
      setError(null);
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to fetch products');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm('Are you sure you want to delete this product?')) return;

    try {
      await productApi.delete(storeId!, id);
      fetchProducts();
      fetchCategories();
    } catch (err: any) {
      alert(err.response?.data?.message || 'Failed to delete product');
    }
  };

  const resetFilters = () => {
    setPage(1);
    setCategory('');
    setMinPrice('');
    setMaxPrice('');
    setMinPriceDraft('');
    setMaxPriceDraft('');
    setPriceFilterError(null);
    setSortBy('createdAt');
    setSortOrder('DESC');
  };

  if (loading) return <div className="loading">Loading products...</div>;
  if (error) return <div className="error">{error}</div>;

  return (
    <div>
      <div className="page-header">
        <h1 className="page-title">Products</h1>
        <div style={{ display: 'flex', gap: '1rem' }}>
          <Link to={`/stores/${storeId}/products/new`} className="btn btn-primary">
            Add Product
          </Link>
          <Link to={`/stores/${storeId}`} className="btn btn-secondary">
            Back to Store
          </Link>
        </div>
      </div>

      <div className="filters">
        <h3>Filters</h3>
        <div className="filters-grid">
          <div className="form-group">
            <label className="form-label">Category</label>
            <select
              value={category}
              onChange={(e) => {
                setCategory(e.target.value);
                setPage(1);
              }}
              className="form-select"
              disabled={categoriesLoading}
            >
              <option value="">All categories</option>
              {categories.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>
          <div className="form-group">
            <label className="form-label">Min Price</label>
            <input
              type="number"
              value={minPriceDraft}
              onChange={(e) => {
                setMinPriceDraft(e.target.value);
                if (priceFilterError) setPriceFilterError(null);
              }}
              onBlur={commitPriceFilters}
              onKeyDown={(e) => e.key === 'Enter' && commitPriceFilters()}
              className="form-input"
              placeholder="0"
              min="0"
              step="0.01"
              aria-invalid={!!priceFilterError}
            />
          </div>
          <div className="form-group">
            <label className="form-label">Max Price</label>
            <input
              type="number"
              value={maxPriceDraft}
              onChange={(e) => {
                setMaxPriceDraft(e.target.value);
                if (priceFilterError) setPriceFilterError(null);
              }}
              onBlur={commitPriceFilters}
              onKeyDown={(e) => e.key === 'Enter' && commitPriceFilters()}
              className="form-input"
              placeholder="1000"
              min="0"
              step="0.01"
              aria-invalid={!!priceFilterError}
            />
            {priceFilterError && (
              <div className="form-error" style={{ marginTop: '0.5rem' }}>
                {priceFilterError}
              </div>
            )}
          </div>
          <div className="form-group">
            <label className="form-label">Sort By</label>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="form-select"
            >
              <option value="name">Name</option>
              <option value="category">Category</option>
              <option value="price">Price</option>
              <option value="quantity">Quantity</option>
              <option value="createdAt">Created Date</option>
              <option value="updatedAt">Updated Date</option>
            </select>
          </div>
          <div className="form-group">
            <label className="form-label">Sort Order</label>
            <select
              value={sortOrder}
              onChange={(e) => setSortOrder(e.target.value as 'ASC' | 'DESC')}
              className="form-select"
            >
              <option value="ASC">Ascending</option>
              <option value="DESC">Descending</option>
            </select>
          </div>
          <div className="form-group">
            <label className="form-label">Items Per Page</label>
            <select
              value={limit}
              onChange={(e) => {
                setLimit(parseInt(e.target.value));
                setPage(1);
              }}
              className="form-select"
            >
              <option value="10">10</option>
              <option value="20">20</option>
              <option value="50">50</option>
              <option value="100">100</option>
            </select>
          </div>
        </div>
        <button onClick={resetFilters} className="btn btn-secondary">
          Reset Filters
        </button>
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
                      <button
                        onClick={() => handleDelete(product.id)}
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

        {pagination && (
          <div className="pagination">
            <button
              onClick={() => setPage(page - 1)}
              disabled={!pagination.hasPreviousPage}
              className="btn btn-secondary"
            >
              Previous
            </button>
            <span>
              Page {pagination.page} of {pagination.totalPages} (Total: {pagination.total})
            </span>
            <button
              onClick={() => setPage(page + 1)}
              disabled={!pagination.hasNextPage}
              className="btn btn-secondary"
            >
              Next
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default ProductList;
