import 'package:flutter/material.dart';
import 'package:cloud_firestore/cloud_firestore.dart';

class AuctionPage extends StatelessWidget {
  const AuctionPage({super.key});

  // 出價按鈕的邏輯
  Future<void> placeBid(int currentPrice) async {
    final int newBid = currentPrice + 100; // 每次加價 100
    
    // 更新 Firebase 資料庫
    await FirebaseFirestore.instance
        .collection('items')
        .doc('item_001') // 假設你的商品 ID 是 item_001
        .update({'current_price': newBid});
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('🔥 即時線上拍賣')),
      body: StreamBuilder<DocumentSnapshot>(
        // 監聽 Firebase 資料庫的變動
        stream: FirebaseFirestore.instance.collection('items').doc('item_001').snapshots(),
        builder: (context, snapshot) {
          if (snapshot.hasError) return const Center(child: Text('發生錯誤'));
          if (!snapshot.hasData || !snapshot.data!.exists) {
            return const Center(child: Text('商品載入中，請確保資料庫有 item_001 文件'));
          }

          var data = snapshot.data!.data() as Map<String, dynamic>;
          int price = data['current_price'] ?? 0;

          return Padding(
            padding: const EdgeInsets.all(20.0),
            child: Column(
              mainAxisAlignment: MainAxisAlignment.center,
              children: [
                Image.network('https://via.placeholder.com/300', height: 200), // 商品假圖
                const SizedBox(height: 20),
                Text(data['title'] ?? '無標題商品', style: const TextStyle(fontSize: 28, fontWeight: FontWeight.bold)),
                const SizedBox(height: 10),
                Text('目前價格', style: TextStyle(color: Colors.grey[600], fontSize: 18)),
                Text('\$ $price', style: const TextStyle(fontSize: 48, color: Colors.red, fontWeight: FontWeight.bold)),
                const SizedBox(height: 40),
                SizedBox(
                  width: double.infinity,
                  height: 60,
                  child: ElevatedButton(
                    style: ElevatedButton.styleFrom(backgroundColor: Colors.blue),
                    onPressed: () => placeBid(price),
                    child: const Text('我出價 (+$100)', style: TextStyle(fontSize: 20, color: Colors.white)),
                  ),
                ),
              ],
            ),
          );
        },
      ),
    );
  }
}