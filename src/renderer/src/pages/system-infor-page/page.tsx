import { useEffect, useState } from 'react'

// --- COMPONENT MỚI: TRANG THÔNG TIN HỆ THỐNG ---
export function SystemInfoPage() {
  const [stats, setStats] = useState<any>(null)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const getStats = async () => {
      try {
        console.log('window', window)
        if (window.electronAPI) {
          const systemStats = await window.electronAPI.getSystemStats()
          setStats(systemStats)
        } else {
          console.error('electronAPI is not available on window object. Check your preload script.')
          setError('Không thể tải thông tin hệ thống. Cấu hình IPC bị lỗi.')
        }
      } catch (err: any) {
        setError(err.message)
      }
    }

    getStats() // Lấy dữ liệu lần đầu
    const intervalId = setInterval(getStats, 2000) // Cập nhật mỗi 2 giây

    return () => clearInterval(intervalId) // Dọn dẹp khi component unmount
  }, [])

  if (error) {
    return (
      <div
        className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative"
        role="alert"
      >
        {error}
      </div>
    )
  }

  if (!stats) {
    return <div className="text-center p-10">Đang tải thông tin hệ thống...</div>
  }

  // Helper component cho thanh tiến trình
  const ProgressBar = ({
    value,
    max,
    label,
    unit
  }: {
    value: number
    max: number
    label: string
    unit: string
  }) => {
    const percentage = (value / max) * 100
    return (
      <div>
        <div className="flex justify-between mb-1">
          <span className="text-base font-medium text-blue-700">{label}</span>
          <span className="text-sm font-medium text-blue-700">
            {value.toFixed(2)} / {max.toFixed(2)} {unit}
          </span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-4">
          <div className="bg-blue-600 h-4 rounded-full" style={{ width: `${percentage}%` }}></div>
        </div>
      </div>
    )
  }

  return (
    <div className="bg-white p-6 rounded-lg shadow-lg max-w-2xl mx-auto space-y-6">
      <h1 className="text-3xl font-bold text-gray-800 border-b pb-2">Thông tin Hệ thống</h1>

      {/* RAM Info */}
      <div>
        <h2 className="text-xl font-semibold mb-2">Bộ nhớ RAM</h2>
        <ProgressBar
          value={stats.ram.usedGb}
          max={stats.ram.totalGb}
          label="Đang sử dụng"
          unit="GB"
        />
      </div>

      {/* Disk Info */}
      {stats.disk && (
        <div>
          <h2 className="text-xl font-semibold mb-2">Ổ đĩa (C:)</h2>
          <ProgressBar
            value={stats.disk.usedGb}
            max={stats.disk.totalGb}
            label="Đã dùng"
            unit="GB"
          />
        </div>
      )}

      {/* Battery Info */}
      {stats.battery && (
        <div>
          <h2 className="text-xl font-semibold mb-2">Thông tin Pin</h2>
          <div className="flex items-center gap-4 bg-gray-100 p-4 rounded-lg">
            <span
              className={`text-2xl ${stats.battery.charging ? 'text-green-500' : 'text-yellow-500'}`}
            >
              {stats.battery.charging ? '⚡' : '🔋'}
            </span>
            <div>
              <p>
                <strong>Trạng thái:</strong> {stats.battery.charging ? 'Đang sạc' : 'Đang sử dụng'}
              </p>
              <p>
                <strong>Phần trăm:</strong> {stats.battery.percent}%
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
