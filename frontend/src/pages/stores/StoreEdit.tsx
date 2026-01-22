import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { updateStoreSchema, type UpdateStoreInput } from '../../validators/store.validator';
import { storeApi } from '../../services/api';

function StoreEdit() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<UpdateStoreInput>({
    resolver: zodResolver(updateStoreSchema),
  });

  useEffect(() => {
    if (id) fetchStore();
  }, [id]);

  const fetchStore = async () => {
    try {
      setLoading(true);
      const response = await storeApi.getById(id!);
      reset(response.data.result);
      setError(null);
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to fetch store');
    } finally {
      setLoading(false);
    }
  };

  const onSubmit = async (data: UpdateStoreInput) => {
    try {
      setError(null);
      await storeApi.update(id!, data);
      navigate(`/stores/${id}`);
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to update store');
    }
  };

  if (loading) return <div className="loading">Loading store...</div>;

  return (
    <div>
      <div className="page-header">
        <h1 className="page-title">Edit Store</h1>
        <button onClick={() => navigate(`/stores/${id}`)} className="btn btn-secondary">
          Back to Store
        </button>
      </div>

      <div className="card">
        {error && <div className="error">{error}</div>}
        <form onSubmit={handleSubmit(onSubmit)}>
          <div className="form-group">
            <label className="form-label">Name</label>
            <input
              type="text"
              {...register('name')}
              className="form-input"
            />
            {errors.name && <div className="form-error">{errors.name.message}</div>}
          </div>

          <div className="form-group">
            <label className="form-label">Location</label>
            <input
              type="text"
              {...register('location')}
              className="form-input"
            />
            {errors.location && <div className="form-error">{errors.location.message}</div>}
          </div>

          <div className="form-group">
            <label className="form-label">Status</label>
            <select {...register('status')} className="form-select">
              <option value="">Select status</option>
              <option value="open">Open</option>
              <option value="closed">Closed</option>
              <option value="maintenance">Maintenance</option>
              <option value="temporarily_closed">Temporarily Closed</option>
              <option value="closed_permanently">Closed Permanently</option>
              <option value="closed_temporarily">Closed Temporarily</option>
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
              {isSubmitting ? 'Updating...' : 'Update Store'}
            </button>
            <button
              type="button"
              onClick={() => navigate(`/stores/${id}`)}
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

export default StoreEdit;
