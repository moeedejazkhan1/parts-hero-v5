import { Routes, Route, Navigate } from 'react-router';
import { AuthProvider } from '@/contexts/AuthContext';
import { ToastProvider } from '@/contexts/ToastContext';
import { CartProvider } from '@/contexts/CartContext';
import { ThemeProvider } from '@/contexts/ThemeContext';
import Layout from '@/components/Layout';
import Login from '@/pages/Login';
import ComingSoon from '@/pages/ComingSoon';
import Landing from '@/pages/Landing';
import About from '@/pages/About';
import ScrollToTop from '@/components/ScrollToTop';
import Dashboard from '@/pages/Dashboard';
import Search from '@/pages/Search';
import Garage from '@/pages/Garage';
import Vault from '@/pages/Vault';
import Academy from '@/pages/Academy';
import News from '@/pages/News';
import Promos from '@/pages/Promos';
import Deliveries from '@/pages/Deliveries';
import DeliveryHero from '@/pages/DeliveryHero';
import Tree from '@/pages/Tree';
import Tags from '@/pages/Tags';
import Chat from '@/pages/Chat';
import Orders from '@/pages/Orders';
import CartPage from '@/pages/CartPage';
import { useAuth } from '@/contexts/AuthContext';

function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { isAuthenticated } = useAuth();
  return isAuthenticated ? children : <Navigate to="/login" replace />;
}

export default function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <ToastProvider>
          <CartProvider>
            <ScrollToTop />
            <Routes>
              {/* Phase 1: Coming Soon — Proof / Teaser */}
              <Route path="/" element={<ComingSoon />} />

              {/* Phase 2: Landing — See it work */}
              <Route path="/landing" element={<Landing />} />

              {/* Phase 3: About / Investor Info — with audience sub-tabs */}
              <Route path="/about" element={<About />} />
              <Route path="/about/:tab" element={<About />} />
              <Route path="/about-inventor" element={<About />} />

              {/* Auth */}
              <Route path="/login" element={<Login />} />

              {/* App Pages (protected, inside Layout) */}
              <Route element={<Layout />}>
                <Route path="dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
                <Route path="search" element={<ProtectedRoute><Search /></ProtectedRoute>} />
                <Route path="garage" element={<ProtectedRoute><Garage /></ProtectedRoute>} />
                <Route path="vault" element={<ProtectedRoute><Vault /></ProtectedRoute>} />
                <Route path="academy" element={<ProtectedRoute><Academy /></ProtectedRoute>} />
                <Route path="news" element={<ProtectedRoute><News /></ProtectedRoute>} />
                <Route path="promos" element={<ProtectedRoute><Promos /></ProtectedRoute>} />
                <Route path="deliveries" element={<ProtectedRoute><Deliveries /></ProtectedRoute>} />
                <Route path="delivery" element={<ProtectedRoute><DeliveryHero /></ProtectedRoute>} />
                <Route path="tree" element={<ProtectedRoute><Tree /></ProtectedRoute>} />
                <Route path="tags" element={<ProtectedRoute><Tags /></ProtectedRoute>} />
                <Route path="chat" element={<ProtectedRoute><Chat /></ProtectedRoute>} />
                <Route path="orders" element={<ProtectedRoute><Orders /></ProtectedRoute>} />
                <Route path="cart" element={<ProtectedRoute><CartPage /></ProtectedRoute>} />
              </Route>
            </Routes>
          </CartProvider>
        </ToastProvider>
      </AuthProvider>
    </ThemeProvider>
  );
}
