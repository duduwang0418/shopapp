import 'package:flutter/material.dart';
import 'package:firebase_core/firebase_core.dart';
import 'firebase_options.dart';
import 'pages/home_page.dart';
import 'pages/login_page.dart';
import 'pages/auction_page.dart';
import 'pages/my_auctions_page.dart';
import 'pages/profile_page.dart';

void main() async {
  WidgetsFlutterBinding.ensureInitialized();
  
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
      title: '線上拍賣平台',
      theme: ThemeData(
        colorScheme: ColorScheme.fromSeed(
          seedColor: const Color(0xFF6200EE),
          brightness: Brightness.light,
        ),
        useMaterial3: true,
        appBarTheme: const AppBarTheme(
          elevation: 0,
          centerTitle: true,
        ),
      ),
      home: const HomePage(),
      routes: {
        '/home': (context) => const HomePage(),
        '/login': (context) => const LoginPage(),
        '/auction': (context) => const AuctionPage(),
        '/my-auctions': (context) => const MyAuctionsPage(),
        '/profile': (context) => const ProfilePage(),
      },
    );
  }
}