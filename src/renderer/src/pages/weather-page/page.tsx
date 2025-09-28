import { useEffect, useState } from 'react'

// --- COMPONENT MỚI: TRANG THỜI TIẾT ---
export // --- COMPONENT THỜI TIẾT ĐÃ CẬP NHẬT ---
function WeatherPage() {
  const [weatherData, setWeatherData] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const city = 'Bien Hoa'
  // THAY THẾ BẰNG API KEY MỚI CỦA BẠN TỪ WEATHERAPI.COM
  const apiKey: string = '8837658226374837a1d95911252809'

  useEffect(() => {
    if (!apiKey || apiKey === 'YOUR_API_KEY_HERE') {
      setError('Vui lòng cung cấp API key của WeatherAPI.com trong file src/App.tsx.')
      setLoading(false)
      return
    }

    const fetchWeather = async () => {
      try {
        setLoading(true)
        setError(null)
        // URL API đã được thay đổi để dùng WeatherAPI.com
        const url = `https://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${city}&lang=vi`
        const response = await fetch(url)

        if (!response.ok) {
          const errorData = await response.json()
          // Lấy thông báo lỗi từ cấu trúc của WeatherAPI
          throw new Error(errorData.error.message || 'Không thể lấy dữ liệu thời tiết.')
        }

        const data = await response.json()
        setWeatherData(data)
      } catch (err: any) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    fetchWeather()
  }, [city, apiKey])

  if (loading) {
    return <div className="text-center p-10">Đang tải dữ liệu thời tiết...</div>
  }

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

  if (!weatherData) {
    return null
  }

  // Cấu trúc dữ liệu đã được cập nhật để phù hợp với WeatherAPI.com
  const { location, current } = weatherData
  const description = current.condition.text
  const iconUrl = `https:${current.condition.icon}`

  return (
    <div className="bg-white p-6 rounded-lg shadow-lg max-w-md mx-auto">
      <h1 className="text-2xl font-bold text-gray-800">Thời tiết hiện tại ở</h1>
      <h2 className="text-4xl font-extrabold text-blue-600 mb-4">{location.name}</h2>

      <div className="flex items-center justify-center mb-4">
        <img src={iconUrl} alt={description} className="w-24 h-24" />
        <div className="ml-4">
          <p className="text-5xl font-bold">{Math.round(current.temp_c)}°C</p>
          <p className="text-lg text-gray-600 capitalize">{description}</p>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 text-center">
        <div className="bg-gray-100 p-3 rounded-lg">
          <p className="font-semibold text-gray-700">Cảm giác như</p>
          <p className="text-xl">{Math.round(current.feelslike_c)}°C</p>
        </div>
        <div className="bg-gray-100 p-3 rounded-lg">
          <p className="font-semibold text-gray-700">Độ ẩm</p>
          <p className="text-xl">{current.humidity}%</p>
        </div>
        <div className="bg-gray-100 p-3 rounded-lg">
          <p className="font-semibold text-gray-700">Tốc độ gió</p>
          <p className="text-xl">{current.wind_kph.toFixed(1)} km/h</p>
        </div>
        <div className="bg-gray-100 p-3 rounded-lg">
          <p className="font-semibold text-gray-700">Tầm nhìn</p>
          <p className="text-xl">{current.vis_km} km</p>
        </div>
      </div>
    </div>
  )
}
