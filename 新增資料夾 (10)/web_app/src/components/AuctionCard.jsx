export default function AuctionCard({ auction }) {
  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition">
      <div className="bg-gray-200 h-48 flex items-center justify-center">
        <span className="text-6xl">🖼️</span>
      </div>

      <div className="p-4">
        <h3 className="font-bold text-lg mb-2">{auction.title}</h3>

        <div className="flex justify-between items-center mb-3">
          <div>
            <p className="text-sm text-gray-600">當前出價</p>
            <p className="text-xl font-bold text-indigo-600">
              ${auction.currentPrice}
            </p>
          </div>
          <div className="text-right">
            <p className="text-sm text-gray-600">{auction.bids} 個出價</p>
            <p className="text-sm text-red-600 font-semibold">
              {auction.endTime}
            </p>
          </div>
        </div>

        <button className="w-full bg-indigo-600 text-white py-2 rounded hover:bg-indigo-700 transition">
          查看詳情
        </button>
      </div>
    </div>
  )
}
