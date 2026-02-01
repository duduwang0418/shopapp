export default function HomePage() {
  return (
    <div className="text-center py-20">
      <div className="mb-8">
        <span className="text-9xl">⚒️</span>
      </div>
      <h1 className="text-5xl font-bold mb-4">歡迎來到線上拍賣平台</h1>
      <p className="text-xl text-gray-600 mb-8">
        發現珍貴商品，參與激烈的出價競爭
      </p>

      <div className="flex gap-4 justify-center">
        <a
          href="/auctions"
          className="bg-indigo-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-indigo-700 transition"
        >
          開始瀏覽
        </a>
        <a
          href="/login"
          className="bg-white text-indigo-600 border-2 border-indigo-600 px-8 py-3 rounded-lg font-semibold hover:bg-indigo-50 transition"
        >
          登入帳戶
        </a>
      </div>

      <div className="grid grid-cols-3 gap-8 mt-20">
        <div>
          <span className="text-5xl mb-2 block">🔒</span>
          <h3 className="font-bold text-lg mb-2">安全交易</h3>
          <p className="text-gray-600">保護買家和賣家的利益</p>
        </div>
        <div>
          <span className="text-5xl mb-2 block">⭐</span>
          <h3 className="font-bold text-lg mb-2">評分系統</h3>
          <p className="text-gray-600">建立信任，追蹤交易記錄</p>
        </div>
        <div>
          <span className="text-5xl mb-2 block">⚡</span>
          <h3 className="font-bold text-lg mb-2">即時競價</h3>
          <p className="text-gray-600">實時更新，不錯過任何機會</p>
        </div>
      </div>
    </div>
  )
}
