import { useState, useEffect } from 'react'
import AuctionCard from '../components/AuctionCard'
import { auctionService } from '../services'

export default function AuctionsPage() {
  const [auctions, setAuctions] = useState([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')
  const [filterStatus, setFilterStatus] = useState('active')

  useEffect(() => {
    loadAuctions()
  }, [filterStatus])

  const loadAuctions = async () => {
    try {
      setLoading(true)
      const data = await auctionService.getAuctions({ status: filterStatus })
      setAuctions(data.data || [])
    } catch (error) {
      console.error('加載拍賣失敗:', error)
    } finally {
      setLoading(false)
    }
  }

  const filteredAuctions = auctions.filter(auction =>
    auction.title.toLowerCase().includes(searchTerm.toLowerCase())
  )

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-4">拍賣商品</h1>
        <div className="flex gap-4 mb-6">
          <div className="flex-1">
            <input
              type="text"
              placeholder="搜尋商品..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-600"
            />
          </div>
          <button className="bg-indigo-600 text-white px-6 py-2 rounded-lg hover:bg-indigo-700">
            搜尋
          </button>
        </div>

        <div className="flex gap-2">
          {['active', 'ended', 'sold'].map((status) => (
            <button
              key={status}
              onClick={() => setFilterStatus(status)}
              className={`px-4 py-2 rounded-lg transition ${
                filterStatus === status
                  ? 'bg-indigo-600 text-white'
                  : 'border hover:bg-gray-100'
              }`}
            >
              {status === 'active' && '進行中'}
              {status === 'ended' && '已結束'}
              {status === 'sold' && '已售出'}
            </button>
          ))}
        </div>
      </div>

      {loading ? (
        <div className="text-center py-12">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">加載中...</p>
        </div>
      ) : filteredAuctions.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredAuctions.map((auction) => (
            <AuctionCard key={auction.id} auction={auction} />
          ))}
        </div>
      ) : (
        <div className="text-center py-12">
          <span className="text-6xl block mb-4">📭</span>
          <p className="text-gray-600 text-lg">找不到符合條件的拍賣</p>
        </div>
      )}
    </div>
  )
}

