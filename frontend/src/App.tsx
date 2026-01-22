import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import StoreList from './pages/stores/StoreList';
import StoreView from './pages/stores/StoreView';
import StoreEdit from './pages/stores/StoreEdit';
import StoreCreate from './pages/stores/StoreCreate';
import StoreProducts from './pages/stores/StoreProducts';
import StoreAnalytics from './pages/stores/StoreAnalytics';
import ProductList from './pages/products/ProductList';
import ProductView from './pages/products/ProductView';
import ProductEdit from './pages/products/ProductEdit';
import ProductCreate from './pages/products/ProductCreate';
import NotFound from './pages/NotFound';
import Breadcrumbs from './components/Breadcrumbs';
import GlobalLoader from './components/GlobalLoader';
import './App.css';

function App() {
  return (
    <Router>
      <GlobalLoader />
      <div className="app">
        <nav className="navbar">
          <div className="nav-container">
            <Link to="/" className="nav-logo">
                Tiny Inventory
            </Link>
          </div>
        </nav>

        <main className="main-content">
          <Breadcrumbs />
          <Routes>
            <Route path="/" element={<StoreList />} />
            <Route path="/stores" element={<StoreList />} />
            <Route path="/stores/new" element={<StoreCreate />} />
            <Route path="/stores/:storeId/products/new" element={<ProductCreate />} />
            <Route path="/stores/:storeId/products/:id/edit" element={<ProductEdit />} />
            <Route path="/stores/:storeId/products/:id" element={<ProductView />} />
            <Route path="/stores/:storeId/products" element={<ProductList />} />
            <Route path="/stores/:id/products" element={<StoreProducts />} />
            <Route path="/stores/:id/analytics" element={<StoreAnalytics />} />
            <Route path="/stores/:id/edit" element={<StoreEdit />} />
            <Route path="/stores/:id" element={<StoreView />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
