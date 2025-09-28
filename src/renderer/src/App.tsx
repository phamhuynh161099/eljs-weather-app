import React, { PropsWithChildren } from 'react'
import { HashRouter, Link, Navigate, Outlet, Route, Routes, useNavigate } from 'react-router-dom'
import '../index.css'
import { AuthProvider, useAuth } from './context/auth.context'
import { ProtectedLayout } from './pages/(private)/private-layout'
import { PublicLayout } from './pages/(public)/public-layout'
import { WeatherPage } from './pages/weather-page/page'
import { SystemInfoPage } from './pages/system-infor-page/page'

// --- 2. Component Bảo vệ Route (Protected Route) ---
// Component này kiểm tra xem người dùng đã đăng nhập chưa.
// Nếu chưa, nó sẽ điều hướng họ về trang đăng nhập.
function ProtectedRoute({ children }: PropsWithChildren<{}>) {
  const auth = useAuth()

  if (!auth.isAuthenticated) {
    // Người dùng chưa đăng nhập, điều hướng về trang /login
    return <Navigate to="/login" replace />
  }

  // Người dùng đã đăng nhập, hiển thị nội dung được yêu cầu
  return <>{children}</>
}

// --- 4. Các Page Component ---

function HomePage() {
  return (
    <div className="bg-white p-6 rounded-lg shadow-md">
      <h1 className="text-3xl font-bold">Chào mừng đến với Trang Chủ</h1>
      <p className="mt-2 text-gray-600">Đây là trang public, ai cũng có thể xem được.</p>
    </div>
  )
}

function LoginPage() {
  const navigate = useNavigate()
  const auth = useAuth()

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    // Giả lập đăng nhập thành công
    auth.login(() => {
      // Điều hướng đến trang dashboard sau khi đăng nhập
      navigate('/dashboard', { replace: true })
    })
  }

  return (
    <div className="bg-white p-6 rounded-lg shadow-md max-w-sm mx-auto">
      <h1 className="text-2xl font-bold mb-4">Đăng nhập</h1>
      <p className="mb-4 text-gray-600">Bạn cần đăng nhập để xem các nội dung được bảo vệ.</p>
      <form onSubmit={handleSubmit}>
        {/* Các trường input có thể thêm vào đây */}
        <button
          type="submit"
          className="w-full bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
        >
          Đăng nhập (Giả lập)
        </button>
      </form>
    </div>
  )
}

function DashboardPage() {
  return (
    <div className="bg-white p-6 rounded-lg shadow-md">
      <h1 className="text-3xl font-bold text-blue-800">Chào mừng bạn đến Dashboard!</h1>
      <p className="mt-2 text-gray-600">
        Nội dung này được bảo vệ. Chỉ những người dùng đã đăng nhập mới có thể thấy.
      </p>
    </div>
  )
}

function SettingsPage() {
  return (
    <div className="bg-white p-6 rounded-lg shadow-md">
      <h1 className="text-3xl font-bold text-blue-800">Trang Cài đặt</h1>
      <p className="mt-2 text-gray-600">Đây là một trang được bảo vệ khác.</p>
    </div>
  )
}

// --- 5. Component App chính và Cấu hình Router ---
export default function App() {
  return (
    <AuthProvider>
      {/* Phải sử dụng HashRouter cho Electron */}
      <HashRouter>
        <Routes>
          {/* Cụm Router Public */}
          <Route element={<PublicLayout />}>
            <Route path="/" element={<HomePage />} />
            <Route path="/weather" element={<WeatherPage />} />
            <Route path="/system-infor" element={<SystemInfoPage />} />
            <Route path="/login" element={<LoginPage />} />
          </Route>

          {/* Cụm Router Private (Được bảo vệ) */}
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <ProtectedLayout />
              </ProtectedRoute>
            }
          >
            <Route index element={<DashboardPage />} />
            <Route path="settings" element={<SettingsPage />} />
          </Route>

          {/* Route mặc định nếu không khớp */}
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </HashRouter>
    </AuthProvider>
  )
}
