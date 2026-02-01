class User {
  final String id;
  final String email;
  final String username;
  final String? photoUrl;
  final double rating;
  final int reviewCount;
  final DateTime createdAt;

  User({
    required this.id,
    required this.email,
    required this.username,
    this.photoUrl,
    required this.rating,
    required this.reviewCount,
    required this.createdAt,
  });

  factory User.fromJson(Map<String, dynamic> json) {
    return User(
      id: json['id'] ?? '',
      email: json['email'] ?? '',
      username: json['username'] ?? '',
      photoUrl: json['photoUrl'],
      rating: (json['rating'] ?? 0).toDouble(),
      reviewCount: json['reviewCount'] ?? 0,
      createdAt: DateTime.parse(json['createdAt']),
    );
  }

  Map<String, dynamic> toJson() {
    return {
      'id': id,
      'email': email,
      'username': username,
      'photoUrl': photoUrl,
      'rating': rating,
      'reviewCount': reviewCount,
      'createdAt': createdAt.toIso8601String(),
    };
  }
}
