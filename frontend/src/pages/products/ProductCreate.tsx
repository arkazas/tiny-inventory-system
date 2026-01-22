import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { createProductSchema, type CreateProductInput } from '../../validators/product.validator';
import { productApi } from '../../services/api';

const ADD_NEW_VALUE = '__add_new__';

function ProductCreate() {
  const { storeId } = useParams<{ storeId: string }>();
  const navigate = useNavigate();
  const [error, setError] = useState<string | null>(null);
  const [categories, setCategories] = useState<string[]>([]);
  const [categoriesLoading, setCategoriesLoading] = useState(false);
  const [categoryMode, setCategoryMode] = useState<'select' | 'new'>('select');

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<CreateProductInput>({
    resolver: zodResolver(createProductSchema),
  });

  const categorySelect = watch('category');

  useEffect(() => {
    if (storeId) {
      setCategoriesLoading(true);
      productApi
        .getCategories(storeId)
        .then((res) => {
          const list = res.data.result ?? [];
          setCategories(list);
          if (list.length === 0) {
            setCategoryMode('new');
            setValue('category', '');
          }
        })
        .catch(() => {
          setCategories([]);
          setCategoryMode('new');
          setValue('category', '');
        })
        .finally(() => setCategoriesLoading(false));
    }
  }, [storeId, setValue]);

  const onSubmit = async (data: CreateProductInput) => {
    try {
      setError(null);
      const response = await productApi.create(storeId!, data);
      navigate(`/stores/${storeId}/products/${response.data.result.id}`);
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to create product');
    }
  };

  return (
    <div>
      <div className="page-header">
        <h1 className="page-title">Create New Product</h1>
        <button
          onClick={() => navigate(`/stores/${storeId}/products`)}
          className="btn btn-secondary"
        >
          Back to Products
        </button>
      </div>

      <div className="card">
        {error && <div className="error">{error}</div>}
        <form onSubmit={handleSubmit(onSubmit)}>
          <div className="form-group">
            <label className="form-label">Name *</label>
            <input
              type="text"
              {...register('name')}
              className="form-input"
            />
            {errors.name && <div className="form-error">{errors.name.message}</div>}
          </div>

          <div className="form-group">
            <label className="form-label">Category *</label>
            <select
              className="form-select"
              disabled={categoriesLoading}
              value={categoryMode === 'new' ? ADD_NEW_VALUE : (categorySelect || '')}
              onChange={(e) => {
                const v = e.target.value;
                if (v === ADD_NEW_VALUE) {
                  setCategoryMode('new');
                  setValue('category', '');
                } else {
                  setCategoryMode('select');
                  setValue('category', v);
                }
              }}
            >
              <option value="">Select category</option>
              {categories.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
              <option value={ADD_NEW_VALUE}>— Add new category —</option>
            </select>
            {categoryMode === 'new' && (
              <input
                type="text"
                {...register('category')}
                className="form-input"
                style={{ marginTop: '0.5rem' }}
                placeholder="Enter new category name"
              />
            )}
            {errors.category && <div className="form-error">{errors.category.message}</div>}
          </div>

          <div className="form-group">
            <label className="form-label">Price *</label>
            <input
              type="number"
              step="0.01"
              min="0"
              {...register('price', { valueAsNumber: true })}
              className="form-input"
            />
            {errors.price && <div className="form-error">{errors.price.message}</div>}
          </div>

          <div className="form-group">
            <label className="form-label">Quantity *</label>
            <input
              type="number"
              min="0"
              {...register('quantity', { valueAsNumber: true })}
              className="form-input"
            />
            {errors.quantity && <div className="form-error">{errors.quantity.message}</div>}
          </div>

          <div className="form-group">
            <label className="form-label">Status</label>
            <select {...register('status')} className="form-select">
              <option value="">Select status</option>
              <option value="out_of_stock">Out of Stock</option>
              <option value="discontinued">Discontinued</option>
              <option value="restocking">Restocking</option>
              <option value="preorder">Preorder</option>
              <option value="backorder">Backorder</option>
              <option value="special">Special</option>
              <option value="limited_time">Limited Time</option>
              <option value="new">New</option>
              <option value="featured">Featured</option>
            </select>
            {errors.status && <div className="form-error">{errors.status.message}</div>}
          </div>

          <div className="form-group">
            <label className="form-label">
              <input
                type="checkbox"
                {...register('isActive')}
                style={{ marginRight: '0.5rem' }}
              />
              Active
            </label>
          </div>

          <div style={{ display: 'flex', gap: '1rem', marginTop: '2rem' }}>
            <button type="submit" className="btn btn-primary" disabled={isSubmitting}>
              {isSubmitting ? 'Creating...' : 'Create Product'}
            </button>
            <button
              type="button"
              onClick={() => navigate(`/stores/${storeId}/products`)}
              className="btn btn-secondary"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default ProductCreate;
