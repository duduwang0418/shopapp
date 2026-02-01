import 'package:cloud_firestore/cloud_firestore.dart';
import '../models/item_model.dart';

class DatabaseService {
  final FirebaseFirestore _db = FirebaseFirestore.instance;

  // 獲取所有拍賣商品流 (Stream)
  Stream<List<AuctionItem>> getAuctionItems() {
    return _db.collection('items').snapshots().map((snapshot) =>
        snapshot.docs.map((doc) => AuctionItem.fromFirestore(doc)).toList());
  }

  // 新增拍賣商品
  Future<void> addItem(String title, double price, String desc) async {
    await _db.collection('items').add({
      'title': title,
      'currentPrice': price,
      'description': desc,
      'endTime': DateTime.now().add(const Duration(days: 7)),
      'sellerId': 'user_123', // 之後可接 Firebase Auth 的 uid
      'imageUrl': 'https://via.placeholder.com/150',
    });
  }
}