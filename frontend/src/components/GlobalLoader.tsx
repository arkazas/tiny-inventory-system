import { useEffect, useState } from 'react';
import { addApiLoadingListener, removeApiLoadingListener } from '../services/api';
import './GlobalLoader.css';

function GlobalLoader() {
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fn = (value: boolean) => setLoading(value);
    addApiLoadingListener(fn);
    return () => removeApiLoadingListener(fn);
  }, []);

  if (!loading) return null;

  return (
    <div className="global-loader" role="status" aria-live="polite" aria-label="Loading">
      <div className="global-loader-backdrop" />
      <div className="global-loader-spinner" />
      <span className="global-loader-text">Loading...</span>
    </div>
  );
}

export default GlobalLoader;
