import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuthStore } from '../store'

export default function ProfilePage() {
  const navigate = useNavigate()
  const user = useAuthStore((state) => state.user)
  const logout = useAuthStore((state) => state.logout)
  const [userData, setUserData] = useState(null)

  useEffect(() => {
    if (user) {
      setUserData(user)
    } else {
      navigate('/login')
    }
  }, [user, navigate])

  const handleLogout = () => {
    logout()
    localStorage.removeItem('authToken')
    navigate('/login')
  }

  if (!userData) {
    return (
      <div className="text-center py-12">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600 mx-auto"></div>
      </div>
    )
  }

  return (
    <div className="max-w-2xl mx-auto">
      <div className="bg-white rounded-lg shadow-lg p-8 mb-8">
        <div className="text-center mb-8">
          <div className="w-24 h-24 bg-gradient-to-br from-indigo-400 to-purple-400 rounded-full mx-auto mb-4 flex items-center justify-center text-4xl">
            👤
          </div>
          <h1 className="text-3xl font-bold">{userData.username || '用戶'}</h1>
          <p className="text-gray-600">{userData.email}</p>
        </div>

        <div className="grid grid-cols-3 gap-4 mb-8">
          <div className="text-center p-4 bg-indigo-50 rounded-lg">
            <p className="text-3xl font-bold text-indigo-600">4.8</p>
            <p className="text-gray-600 text-sm">平均評分</p>
          </div>
          <div className="text-center p-4 bg-indigo-50 rounded-lg">
            <p className="text-3xl font-bold text-indigo-600">127</p>
            <p className="text-gray-600 text-sm">交易次數</p>
          </div>
          <div className="text-center p-4 bg-indigo-50 rounded-lg">
            <p className="text-3xl font-bold text-indigo-600">2年</p>
            <p className="text-gray-600 text-sm">會員期間</p>
          </div>
        </div>

        <div className="space-y-2">
          <button className="w-full bg-indigo-600 text-white py-2 rounded-lg font-semibold hover:bg-indigo-700 transition">
            編輯個人資料
          </button>
          <button className="w-full border border-gray-300 py-2 rounded-lg hover:bg-gray-100 transition">
            帳戶設定
          </button>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-lg p-8">
        <h2 className="text-2xl font-bold mb-6">帳戶選項</h2>
        <ul className="space-y-4">
          <li className="flex justify-between items-center p-4 border-b hover:bg-gray-50 cursor-pointer">
            <span>出價記錄</span>
            <span className="text-gray-400">→</span>
          </li>
          <li className="flex justify-between items-center p-4 border-b hover:bg-gray-50 cursor-pointer">
            <span>已售出商品</span>
            <span className="text-gray-400">→</span>
          </li>
          <li className="flex justify-between items-center p-4 border-b hover:bg-gray-50 cursor-pointer">
            <span>購買記錄</span>
            <span className="text-gray-400">→</span>
          </li>
          <li className="flex justify-between items-center p-4 hover:bg-gray-50 cursor-pointer">
            <span>聯絡我們</span>
            <span className="text-gray-400">→</span>
          </li>
        </ul>

        <button
          onClick={handleLogout}
          className="w-full mt-6 bg-red-600 text-white py-2 rounded-lg font-semibold hover:bg-red-700 transition"
        >
          登出
        </button>
      </div>
    </div>
  )
}

