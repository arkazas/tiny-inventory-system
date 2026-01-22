import { useEffect, useState } from 'react';
import { useLocation, Link } from 'react-router-dom';
import { storeApi, productApi } from '../services/api';

interface Crumb {
  label: string;
  path?: string;
}

/** Parse pathname to get storeId and productId. Breadcrumbs render outside Routes so useParams() is empty. */
function parseStorePaths(path: string): { storeId?: string; productId?: string; productEdit?: boolean } {
  const parts = path.split('/').filter(Boolean);
  if (parts[0] !== 'stores' || !parts[1] || parts[1] === 'new') return {};
  const storeId = parts[1];
  if (parts[2] === 'products' && parts[3]) {
    const productEdit = parts[4] === 'edit';
    const productId = parts[3] === 'new' ? undefined : parts[3];
    return { storeId, productId, productEdit };
  }
  return { storeId };
}

function Breadcrumbs() {
  const { pathname: path } = useLocation();
  const { storeId, productId, productEdit } = parseStorePaths(path);
  const [storeName, setStoreName] = useState<string | null>(null);
  const [productName, setProductName] = useState<string | null>(null);

  useEffect(() => {
    if (!storeId) {
      setStoreName(null);
      setProductName(null);
      return;
    }
    let cancelled = false;
    setStoreName(null);
    storeApi.getById(storeId).then(
      (res) => { if (!cancelled) setStoreName(res.data.result?.name ?? null); },
      () => { if (!cancelled) setStoreName(null); }
    );
    return () => { cancelled = true; };
  }, [storeId]);

  useEffect(() => {
    if (!storeId || !productId) {
      setProductName(null);
      return;
    }
    let cancelled = false;
    setProductName(null);
    productApi.getById(storeId, productId).then(
      (res) => { if (!cancelled) setProductName(res.data.result?.name ?? null); },
      () => { if (!cancelled) setProductName(null); }
    );
    return () => { cancelled = true; };
  }, [storeId, productId]);

  const storeLabel = storeName ?? 'Store';
  const productLabel = productName ?? 'Product';

  const crumbs: Crumb[] = [];

  if (path === '/' || path === '/stores') {
    crumbs.push({ label: 'Stores' });
  } else if (path.startsWith('/stores')) {
    crumbs.push({ label: 'Stores', path: '/stores' });

    if (path === '/stores/new') {
      crumbs.push({ label: 'New Store' });
    } else if (storeId) {
      const storePath = `/stores/${storeId}`;
      if (path === storePath) {
        crumbs.push({ label: storeLabel });
      } else if (path === `${storePath}/edit`) {
        crumbs.push({ label: storeLabel, path: storePath });
        crumbs.push({ label: 'Edit' });
      } else if (path === `${storePath}/products` && !productId) {
        crumbs.push({ label: storeLabel, path: storePath });
        crumbs.push({ label: 'Products' });
      } else if (path === `${storePath}/analytics`) {
        crumbs.push({ label: storeLabel, path: storePath });
        crumbs.push({ label: 'Analytics' });
      } else if (path === `${storePath}/products/new`) {
        crumbs.push({ label: storeLabel, path: storePath });
        crumbs.push({ label: 'Products', path: `${storePath}/products` });
        crumbs.push({ label: 'New Product' });
      } else if (productId) {
        const productPath = `${storePath}/products/${productId}`;
        crumbs.push({ label: storeLabel, path: storePath });
        crumbs.push({ label: 'Products', path: `${storePath}/products` });
        if (productEdit && path === `${productPath}/edit`) {
          crumbs.push({ label: productLabel, path: productPath });
          crumbs.push({ label: 'Edit' });
        } else {
          crumbs.push({ label: productLabel });
        }
      }
    }
  }

  if (crumbs.length === 0) return null;

  return (
    <nav className="breadcrumbs" aria-label="Breadcrumb">
      <ol className="breadcrumbs-list">
        {crumbs.map((crumb, i) => (
          <li key={i} className="breadcrumbs-item">
            {i > 0 && <span className="breadcrumbs-sep" aria-hidden="true">/</span>}
            {crumb.path && i < crumbs.length - 1 ? (
              <Link to={crumb.path} className="breadcrumbs-link">
                {crumb.label}
              </Link>
            ) : (
              <span className="breadcrumbs-current">{crumb.label}</span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

export default Breadcrumbs;
