import { Link } from 'react-router-dom'

export default function Navbar() {
  return (
    <nav className="bg-indigo-600 text-white shadow-lg">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          <Link to="/" className="flex items-center gap-2 text-2xl font-bold">
            <span>⚒️</span>
            <span>線上拍賣</span>
          </Link>

          <ul className="flex gap-6 items-center">
            <li>
              <Link to="/" className="hover:text-indigo-200">
                首頁
              </Link>
            </li>
            <li>
              <Link to="/auctions" className="hover:text-indigo-200">
                拍賣商品
              </Link>
            </li>
            <li>
              <Link to="/my-auctions" className="hover:text-indigo-200">
                我的拍賣
              </Link>
            </li>
            <li>
              <Link to="/profile" className="hover:text-indigo-200">
                個人資料
              </Link>
            </li>
            <li>
              <Link
                to="/login"
                className="bg-white text-indigo-600 px-4 py-2 rounded hover:bg-indigo-50"
              >
                登入
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  )
}
