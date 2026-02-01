import 'package:flutter/material.dart';
import 'package:firebase_auth/firebase_auth.dart';
import 'auction_page.dart';

class LoginPage extends StatelessWidget {
  const LoginPage({super.key});

  // 匿名登入邏輯
  Future<void> signInAnonymously(BuildContext context) async {
    try {
      await FirebaseAuth.instance.signInAnonymously();
      // 登入成功後跳轉到拍賣頁
      Navigator.pushReplacement(
        context, 
        MaterialPageRoute(builder: (context) => const AuctionPage())
      );
    } catch (e) {
      print("登入失敗: $e");
    }
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      body: Center(
        child: Column(
          mainAxisAlignment: MainAxisAlignment.center,
          children: [
            const Icon(Icons.gavel, size: 100, color: Colors.blue),
            const SizedBox(height: 20),
            const Text("歡迎來到線上拍賣", style: TextStyle(fontSize: 24, fontWeight: FontWeight.bold)),
            const SizedBox(height: 40),
            ElevatedButton(
              onPressed: () => signInAnonymously(context),
              child: const Text("快速進入拍賣場"),
            ),
          ],
        ),
      ),
    );
  }
}