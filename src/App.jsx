import { Routes, Route, Navigate } from 'react-router-dom'
import Navbar from './components/Navbar'
import AdminDashboard from './pages/dashboard/AdminDashboard'
import MerchantDashboard from './pages/dashboard/MerchantDashboard'
import MemberDashboard from './pages/dashboard/MemberDashboard'
import ProtectedRoute from './routes/ProtectedRoute'
import DynamicLogin from './pages/login/DynamicLogin'
import NotFound from './NotFound'

export default function App() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main className="max-w-6xl mx-auto px-4 py-6">
        <Routes>
          <Route path="/" element={<Navigate to="/login" replace />} />

          <Route path="/login" element={<DynamicLogin />} />

          <Route element={<ProtectedRoute requireRole="admin" />}>
            <Route path="/dashboard/admin" element={<AdminDashboard />} />
          </Route>

          <Route element={<ProtectedRoute requireRole="merchant" />}>
            <Route path="/dashboard/merchant" element={<MerchantDashboard />} />
          </Route>

          <Route element={<ProtectedRoute requireRole="member" />}>
            <Route path="/dashboard/member" element={<MemberDashboard />} />
          </Route>

          <Route path="*" element={<NotFound/>} />
        </Routes>
      </main>
    </div>
  )
}
