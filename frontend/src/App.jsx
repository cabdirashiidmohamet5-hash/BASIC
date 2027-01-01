import ProtectedRoute from './components/auth/protectedRoute';
import './App.css';
import { Navigate, Route, Routes } from 'react-router';

// import AdminProtectedRoute from './components/auth/adminProtectedRoute';
// import Admin from './pages/dashboard/admin';
import Login from './pages/auth/login';
import Register from './pages/auth/register';
import Dashboard from './pages/dashboard/dashboardPage';

function App() {
  return (
    <div>
      <Routes>
        <Route path='/login' element={<Login />} />
        <Route path='/register' element={<Register />} />

        <Route
          path='/dashboard'
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />

       {/* <Route 
       path='/admin'
       element={
        <AdminProtectedRoute>
          <Admin/>
        </AdminProtectedRoute>
       }
       /> */}

        <Route path='/' element={<Navigate to="/login" replace />} />
      </Routes>
    </div>
  );
}

export default App;