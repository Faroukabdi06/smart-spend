import './App.css'
import { BrowserRouter, Route, Routes, Navigate } from 'react-router-dom' // ✅ added Navigate
import { useSelector } from "react-redux";

import Navbar from './components/Navbar'
import Signup from './pages/Signup'
import Login from './pages/Login'
import Home from './pages/Home'
import Transactions from './pages/Transactions'
import TransactionForm from './pages/TransactionForm'
import TransactionsDetails from './pages/TransactionDetails'
import Dashboard from './pages/Dashboard'
import Profile from './pages/Profile';

function App() {
  const { user } = useSelector((state) => state.auth);

  const ProtectedRoute = ({ children }) => {
    if (!user) {
      return <Navigate to="/login" replace />; // ✅ now works
    }
    return children;
  };

  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        {/* Public Routes */}
        <Route path='/' element={<Home />} />
        <Route path='/signup' element={<Signup />} />
        <Route path='/login' element={<Login />} />

        {/* Protected Routes */}
        <Route
          path="/transactions"
          element={
            <ProtectedRoute>
              <Transactions />
            </ProtectedRoute>
          }
        />

        <Route
          path='/transactionsform'
          element={
            <ProtectedRoute>
              <TransactionForm />
            </ProtectedRoute>
          }
        />

        <Route
          path="/transactions/:id"
          element={
            <ProtectedRoute>
              <TransactionsDetails />
            </ProtectedRoute>
          }
        />

        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/profile"
          element={
            <ProtectedRoute>
              <Profile />
            </ProtectedRoute>
          }
        />

        <Route path="*" element={<h1>Page Not Found</h1>} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
