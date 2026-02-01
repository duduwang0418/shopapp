import 'package:flutter/material.dart';
import 'package:firebase_core/firebase_core.dart';
import 'firebase_options.dart'; // 如果這行報錯，表示你還沒執行 flutterfire configure
import 'auction_page.dart';

void main() async {
  WidgetsFlutterBinding.ensureInitialized();
  
  // 初始化 Firebase
  await Firebase.initializeApp(
    options: DefaultFirebaseOptions.currentPlatform,
  );
  
  runApp(const MaterialApp(
    home: AuctionPage(),
    debugShowCheckedModeBanner: false,
  ));
}

class MyAuctionApp extends StatelessWidget {
  const MyAuctionApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: '我的線上拍賣',
      theme: ThemeData(primarySwatch: Colors.blue),
      // 使用 StreamBuilder 監聽登入狀態
      home: StreamBuilder<User?>(
        stream: FirebaseAuth.instance.authStateChanges(),
        builder: (context, snapshot) {
          if (snapshot.connectionState == ConnectionState.waiting) {
            return const Center(child: CircularProgressIndicator());
          }
          if (snapshot.hasData) {
            // 如果已登入，顯示拍賣主頁
            return const AuctionPage(); 
          }
          // 如果未登入，顯示登入頁
          return const LoginPage();
        },
      ),
    );
  }
}