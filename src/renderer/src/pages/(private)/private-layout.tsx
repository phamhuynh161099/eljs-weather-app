import { useAuth } from '@renderer/context/auth.context'
import { Link, Outlet, useNavigate } from 'react-router-dom'

// Layout cho các trang private (đã được bảo vệ)
export function ProtectedLayout() {
  const auth = useAuth()
  const navigate = useNavigate()

  const handleLogout = () => {
    auth.logout(() => navigate('/'))
  }

  return (
    <div className="font-sans">
      <header className="bg-blue-800 text-white p-4">
        <nav className="container mx-auto flex justify-between items-center">
          <div className="flex gap-4">
            <Link to="/dashboard" className="hover:text-yellow-300">
              Dashboard
            </Link>
            <Link to="/dashboard/settings" className="hover:text-yellow-300">
              Cài đặt
            </Link>
          </div>
          <button
            onClick={handleLogout}
            className="bg-red-500 hover:bg-red-700 text-white font-bold py-2 px-4 rounded"
          >
            Đăng xuất
          </button>
        </nav>
      </header>
      <main className="container mx-auto p-4">
        <Outlet />
      </main>
    </div>
  )
}
