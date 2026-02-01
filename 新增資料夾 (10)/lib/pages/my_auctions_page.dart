import 'package:flutter/material.dart';

class MyAuctionsPage extends StatefulWidget {
  const MyAuctionsPage({super.key});

  @override
  State<MyAuctionsPage> createState() => _MyAuctionsPageState();
}

class _MyAuctionsPageState extends State<MyAuctionsPage> {
  int _selectedTab = 0;

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('我的拍賣')),
      body: Column(
        children: [
          SingleChildScrollView(
            scrollDirection: Axis.horizontal,
            child: Row(
              children: [
                _buildTab('進行中', 0),
                _buildTab('已結束', 1),
                _buildTab('已贏得', 2),
              ],
            ),
          ),
          Expanded(
            child: _selectedTab == 0
                ? _buildAuctionList('進行中的拍賣')
                : _selectedTab == 1
                    ? _buildAuctionList('已結束的拍賣')
                    : _buildAuctionList('已贏得的拍賣'),
          ),
        ],
      ),
    );
  }

  Widget _buildTab(String label, int index) {
    return Padding(
      padding: const EdgeInsets.all(8),
      child: FilterChip(
        selected: _selectedTab == index,
        onSelected: (selected) {
          setState(() => _selectedTab = index);
        },
        label: Text(label),
      ),
    );
  }

  Widget _buildAuctionList(String title) {
    return Center(
      child: Column(
        mainAxisAlignment: MainAxisAlignment.center,
        children: [
          const Icon(Icons.list_alt, size: 60, color: Colors.grey),
          const SizedBox(height: 16),
          Text('$title 為空'),
        ],
      ),
    );
  }
}
