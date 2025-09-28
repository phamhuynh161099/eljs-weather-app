import { createContext, PropsWithChildren, useContext, useState } from 'react'
// --- 1. Context Xác thực ---
// Định nghĩa kiểu dữ liệu cho context
interface AuthContextType {
  isAuthenticated: boolean
  login: (callback: VoidFunction) => void
  logout: (callback: VoidFunction) => void
}

// Tạo context với giá trị mặc định là null
const AuthContext = createContext<AuthContextType | null>(null)

// Component Provider để bao bọc ứng dụng và cung cấp trạng thái xác thực
export function AuthProvider({ children }: PropsWithChildren<{}>) {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false)

  const login = (callback: VoidFunction) => {
    // Trong thực tế, bạn sẽ gọi API ở đây
    setIsAuthenticated(true)
    callback() // Gọi callback để điều hướng sau khi đăng nhập thành công
  }

  const logout = (callback: VoidFunction) => {
    setIsAuthenticated(false)
    callback()
  }

  const value = { isAuthenticated, login, logout }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

// Custom hook để sử dụng context một cách tiện lợi
export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}
