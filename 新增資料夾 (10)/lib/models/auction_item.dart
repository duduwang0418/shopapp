class AuctionItem {
  final String id;
  final String title;
  final String description;
  final double startPrice;
  final double currentPrice;
  final String imageUrl;
  final DateTime endTime;
  final String sellerId;
  final int totalBids;
  final List<String> bidderIds;
  final String status; // 'active', 'ended', 'sold'

  AuctionItem({
    required this.id,
    required this.title,
    required this.description,
    required this.startPrice,
    required this.currentPrice,
    required this.imageUrl,
    required this.endTime,
    required this.sellerId,
    required this.totalBids,
    required this.bidderIds,
    required this.status,
  });

  factory AuctionItem.fromJson(Map<String, dynamic> json) {
    return AuctionItem(
      id: json['id'] ?? '',
      title: json['title'] ?? '',
      description: json['description'] ?? '',
      startPrice: (json['startPrice'] ?? 0).toDouble(),
      currentPrice: (json['currentPrice'] ?? 0).toDouble(),
      imageUrl: json['imageUrl'] ?? '',
      endTime: DateTime.parse(json['endTime']),
      sellerId: json['sellerId'] ?? '',
      totalBids: json['totalBids'] ?? 0,
      bidderIds: List<String>.from(json['bidderIds'] ?? []),
      status: json['status'] ?? 'active',
    );
  }

  Map<String, dynamic> toJson() {
    return {
      'id': id,
      'title': title,
      'description': description,
      'startPrice': startPrice,
      'currentPrice': currentPrice,
      'imageUrl': imageUrl,
      'endTime': endTime.toIso8601String(),
      'sellerId': sellerId,
      'totalBids': totalBids,
      'bidderIds': bidderIds,
      'status': status,
    };
  }
}
