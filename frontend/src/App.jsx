import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import PGListings from './pages/PGListings';
import FindRoommate from './pages/FindRoommate';
import Favorites from './pages/Favorites';
import AddPGListing from './pages/AddPGListing';
import AddRoommatePost from './pages/AddRoommatePost';
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';
import Login from './pages/Login';
import Register from './pages/Register';
import Verify from './pages/Verify';
import VerifyInfo from './pages/VerifyInfo';
import ForgotPassword from './pages/ForgotPassword';
import ResetPassword from './pages/ResetPassword';
import Profile from './pages/Profile';
import MyListings from './pages/MyListings';

function App() {
  return (
    <Router>
      <AuthProvider>
        <div className="min-h-screen bg-gray-50">
          <Navbar />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/pg-listings" element={<PGListings />} />
            <Route path="/find-roommate" element={<FindRoommate />} />
            <Route path="/favorites" element={<Favorites />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/verify" element={<Verify />} />
            <Route path="/verify-info" element={<VerifyInfo />} />
            <Route path="/forgot-password" element={<ForgotPassword />} />
            <Route path="/reset-password" element={<ResetPassword />} />
            <Route
              path="/profile"
              element={
                <ProtectedRoute>
                  <Profile />
                </ProtectedRoute>
              }
            />
            <Route
              path="/my-listings"
              element={
                <ProtectedRoute>
                  <MyListings />
                </ProtectedRoute>
              }
            />
            <Route
              path="/add-pg"
              element={
                <ProtectedRoute requireVerified>
                  <AddPGListing />
                </ProtectedRoute>
              }
            />
            <Route
              path="/add-roommate"
              element={
                <ProtectedRoute requireVerified>
                  <AddRoommatePost />
                </ProtectedRoute>
              }
            />
          </Routes>
          <Toaster position="top-right" />
        </div>
      </AuthProvider>
    </Router>
  );
}

export default App;
