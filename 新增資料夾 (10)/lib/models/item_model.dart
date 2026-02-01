import 'package:cloud_firestore/cloud_firestore.dart';

class AuctionItem {
  final String id;
  final String title;
  final String description;
  final double currentPrice;
  final String imageUrl;
  final DateTime endTime;
  final String sellerId;

  AuctionItem({
    required this.id,
    required this.title,
    required this.description,
    required this.currentPrice,
    required this.imageUrl,
    required this.endTime,
    required this.sellerId,
  });

  // 將 Firestore 的資料轉為物件
  factory AuctionItem.fromFirestore(DocumentSnapshot doc) {
    Map data = doc.data() as Map<String, dynamic>;
    return AuctionItem(
      id: doc.id,
      title: data['title'] ?? '',
      description: data['description'] ?? '',
      currentPrice: (data['currentPrice'] ?? 0).toDouble(),
      imageUrl: data['imageUrl'] ?? 'https://via.placeholder.com/150',
      endTime: (data['endTime'] as Timestamp).toDate(),
      sellerId: data['sellerId'] ?? '',
    );
  }
}