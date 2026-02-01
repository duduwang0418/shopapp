import 'package:cloud_firestore/cloud_firestore.dart';
import '../models/auction_item.dart';
import '../models/user.dart';

class FirestoreService {
  final FirebaseFirestore _firestore = FirebaseFirestore.instance;

  // 用戶相關操作
  Future<void> saveUser(User user) async {
    try {
      await _firestore.collection('users').doc(user.id).set(user.toJson());
    } catch (e) {
      rethrow;
    }
  }

  Future<User?> getUser(String userId) async {
    try {
      final doc = await _firestore.collection('users').doc(userId).get();
      if (doc.exists) {
        return User.fromJson(doc.data() as Map<String, dynamic>);
      }
      return null;
    } catch (e) {
      rethrow;
    }
  }

  // 拍賣相關操作
  Future<void> createAuction(AuctionItem auction) async {
    try {
      await _firestore
          .collection('auctions')
          .doc(auction.id)
          .set(auction.toJson());
    } catch (e) {
      rethrow;
    }
  }

  Stream<List<AuctionItem>> getActiveAuctions() {
    return _firestore
        .collection('auctions')
        .where('status', isEqualTo: 'active')
        .snapshots()
        .map((snapshot) {
      return snapshot.docs
          .map((doc) =>
              AuctionItem.fromJson(doc.data() as Map<String, dynamic>))
          .toList();
    });
  }

  Future<AuctionItem?> getAuction(String auctionId) async {
    try {
      final doc =
          await _firestore.collection('auctions').doc(auctionId).get();
      if (doc.exists) {
        return AuctionItem.fromJson(doc.data() as Map<String, dynamic>);
      }
      return null;
    } catch (e) {
      rethrow;
    }
  }

  // 出價操作
  Future<void> placeBid({
    required String auctionId,
    required String bidderId,
    required double bidAmount,
  }) async {
    try {
      await _firestore.collection('bids').add({
        'auctionId': auctionId,
        'bidderId': bidderId,
        'bidAmount': bidAmount,
        'timestamp': FieldValue.serverTimestamp(),
      });
    } catch (e) {
      rethrow;
    }
  }
}
