import { useState, useEffect } from 'react'
import { auctionService } from '../services'

export default function MyAuctionsPage() {
  const [selectedTab, setSelectedTab] = useState('active')
  const [auctions, setAuctions] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadMyAuctions()
  }, [selectedTab])

  const loadMyAuctions = async () => {
    try {
      setLoading(true)
      const data = await auctionService.getAuctions({ status: selectedTab })
      setAuctions(data.data || [])
    } catch (error) {
      console.error('加載拍賣失敗:', error)
    } finally {
      setLoading(false)
    }
  }

  const tabs = [
    { id: 'active', label: '進行中' },
    { id: 'ended', label: '已結束' },
    { id: 'sold', label: '已售出' },
  ]

  return (
    <div>
      <h1 className="text-4xl font-bold mb-8">我的拍賣</h1>

      <div className="flex gap-2 mb-8">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setSelectedTab(tab.id)}
            className={`px-6 py-2 rounded-lg font-medium transition ${
              selectedTab === tab.id
                ? 'bg-indigo-600 text-white'
                : 'border border-gray-300 hover:border-indigo-600'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="text-center py-12">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">加載中...</p>
        </div>
      ) : auctions.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {auctions.map((auction) => (
            <div
              key={auction.id}
              className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition"
            >
              <div className="bg-gray-200 h-48 flex items-center justify-center">
                <span className="text-6xl">🖼️</span>
              </div>
              <div className="p-4">
                <h3 className="font-bold text-lg mb-2">{auction.title}</h3>
                <p className="text-sm text-gray-600 mb-3">{auction.description}</p>
                <div className="flex justify-between items-center">
                  <div>
                    <p className="text-sm text-gray-600">當前出價</p>
                    <p className="text-lg font-bold text-indigo-600">
                      ${auction.currentPrice}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-gray-600">
                      {auction.totalBids || 0} 個出價
                    </p>
                    <p className="text-sm font-medium">
                      {new Date(auction.endTime) > new Date()
                        ? '進行中'
                        : '已結束'}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-20">
          <span className="text-6xl block mb-4">📋</span>
          <p className="text-gray-600 text-lg">目前沒有拍賣</p>
        </div>
      )}
    </div>
  )
}

