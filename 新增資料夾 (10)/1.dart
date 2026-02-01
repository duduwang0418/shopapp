import 'package:flutter/material.dart';
import 'package:firebase_core/firebase_core.dart';
import 'firebase_options.dart'; // 這是執行 flutterfire configure 後自動生成的

void main() async {
  // 確保 Flutter 套件都已初始化
  WidgetsFlutterBinding.ensureInitialized();
  
  // 啟動 Firebase
  await Firebase.initializeApp(
    options: DefaultFirebaseOptions.currentPlatform,
  );
  
  runApp(const MyAuctionApp());
}

class MyAuctionApp extends StatelessWidget {
  const MyAuctionApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      home: Scaffold(
        appBar: AppBar(title: const Text('我的線上拍賣')),
        body: const Center(child: Text('Firebase 連線成功！')),
      ),
    );
  }
}