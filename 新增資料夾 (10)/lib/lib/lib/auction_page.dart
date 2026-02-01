import 'package:flutter/material.dart';
import 'package:cloud_firestore/cloud_firestore.dart';

class AuctionPage extends StatelessWidget {
  const AuctionPage({super.key});

  // 核心功能：更新 Firebase 的出價金額
  Future<void> placeBid(int currentPrice) async {
    final int newBid = currentPrice + 100; // 每次按加 100
    
    // 指向資料庫中 ID 為 item_001 的文件
    await FirebaseFirestore.instance
        .collection('items')
        .doc('item_001')
        .update({'current_price': newBid});
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      backgroundColor: Colors.grey[100],
      appBar: AppBar(title: const Text('💎 拍賣現場'), centerTitle: true),
      body: StreamBuilder<DocumentSnapshot>(
        // 監聽 Firebase 資料庫，資料一變，畫面就重畫
        stream: FirebaseFirestore.instance.collection('items').doc('item_001').snapshots(),
        builder: (context, snapshot) {
          if (!snapshot.hasData || !snapshot.data!.exists) {
            return const Center(child: Text('請先在 Firestore 建立一個 ID 為 item_001 的文件'));
          }

          var data = snapshot.data!.data() as Map<String, dynamic>;
          int price = data['current_price'] ?? 0;

          return Column(
            children: [
              // 商品圖片區
              Container(
                margin: const EdgeInsets.all(20),
                height: 250,
                decoration: BoxDecoration(
                  borderRadius: BorderRadius.circular(15),
                  image: const DecorationImage(
                    image: NetworkImage('https://images.unsplash.com/photo-1542291026-7eec264c27ff'),
                    fit: BoxFit.cover,
                  ),
                ),
              ),
              // 商品標題
              Text(data['title'] ?? '未命名商品', style: const TextStyle(fontSize: 24, fontWeight: FontWeight.bold)),
              const Spacer(),
              // 價格顯示區
              Container(
                padding: const EdgeInsets.symmetric(vertical: 30),
                width: double.infinity,
                color: Colors.white,
                child: Column(
                  children: [
                    const Text('目前最高出價', style: TextStyle(fontSize: 16, color: Colors.grey)),
                    Text('\$ $price', style: const TextStyle(fontSize: 50, color: Colors.redAccent, fontWeight: FontWeight.black)),
                  ],
                ),
              ),
              // 按鈕區
              Padding(
                padding: const EdgeInsets.all(20),
                child: SizedBox(
                  width: double.infinity,
                  height: 60,
                  child: ElevatedButton(
                    style: ElevatedButton.styleFrom(backgroundColor: Colors.blueAccent, shape: StadiumBorder()),
                    onPressed: () => placeBid(price),
                    child: const Text('搶先出價 (+$100)', style: TextStyle(fontSize: 20, color: Colors.white)),
                  ),
                ),
              ),
            ],
          );
        },
      ),
    );
  }
}

Future<void> placeBid(int currentPrice) async {
  // 獲取目前登入的使用者 UID
  final user = FirebaseAuth.instance.currentUser;
  if (user == null) return;

  final int newBid = currentPrice + 100;
  
  await FirebaseFirestore.instance
      .collection('items')
      .doc('item_001')
      .update({
        'current_price': newBid,
        'highest_bidder': user.uid, // 紀錄是誰出的最高價
      });
}