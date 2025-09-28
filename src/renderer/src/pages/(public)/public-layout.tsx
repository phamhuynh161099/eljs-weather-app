// --- 3. Các Layout Component ---

import { AppSidebar } from '@renderer/components/app-sidebar'
import { SiteHeader } from '@renderer/components/site-header'
import { SidebarInset, SidebarProvider } from '@renderer/components/ui/sidebar'
import { Outlet } from 'react-router-dom'

// Layout cho các trang public
// export function PublicLayout() {
//   return (
//     <div className="font-sans">
//       <header className="bg-gray-800 text-white p-4">
//         <nav className="container mx-auto flex gap-4">
//           <Link to="/" className="hover:text-blue-300">
//             Trang chủ
//           </Link>
//           <Link to="/login" className="hover:text-blue-300">
//             Đăng nhập
//           </Link>
//         </nav>
//       </header>
//       <main className="container mx-auto p-4">
//         {/* Nội dung của các route con sẽ được hiển thị ở đây */}
//         <Outlet />
//       </main>
//     </div>
//   )
// }
export const PublicLayout = () => {
  return (
    <SidebarProvider
      style={
        {
          '--sidebar-width': 'calc(var(--spacing) * 72)',
          '--header-height': 'calc(var(--spacing) * 12)'
        } as React.CSSProperties
      }
    >
      <AppSidebar variant="inset" />
      <SidebarInset className="overflow-x-auto">
        <SiteHeader />
        <div className="flex flex-1 flex-col p-2">
          <Outlet />
        </div>
      </SidebarInset>
    </SidebarProvider>
  )
}
