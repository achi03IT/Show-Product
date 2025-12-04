import React from 'react';
import { StyleSheet, Text, View, ScrollView, Image } from 'react-native';

export default function App() {
  return (
    <ScrollView style={styles.container}>

      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerText}>ใครซื้อหัมใหญ่ Shop</Text>
        <Text style={styles.subHeaderText}>ใครซื้อร้านนี้ไม่ต่ำกว่า54</Text>
      </View>

      {/* Product Card Component */}
      {products.map((item, index) => (
        <View key={index} style={styles.productCard}>
          <View style={styles.imageBox}>
            <Image source={{ uri: item.icon }} style={styles.productImage} />
          </View>
          <Text style={styles.productName}>{item.name}</Text>
          <Text style={styles.productPrice}>฿ {item.price}</Text>
          <Text style={styles.productDescription}>{item.description}</Text>
        </View>
      ))}

      {/* Footer */}
      <View style={styles.footer}>
        <Text style={styles.footerText}>สินค้าทั้งหมดจัดทำเพื่อการแสดงผล</Text>
      </View>

    </ScrollView>
  );
}

// Product List with Realistic Icons + Descriptions
const products = [
  {
    name: 'iPhone 15 Pro',
    price: '39,900',
    icon: 'https://cdn-icons-png.flaticon.com/512/11087/11087337.png',
    description: 'สมาร์ทโฟนทรงพลัง ชิป A17 Pro ถ่ายรูปสวยแสงน้อยดีมาก',
  },
  {
    name: 'MacBook Air M2',
    price: '42,900',
    icon: 'https://cdn-icons-png.flaticon.com/512/841/841364.png',
    description: 'โน้ตบุ๊กบางเบา ประหยัดพลังงาน เหมาะกับงานเรียน-งานออฟฟิศ',
  },
  {
    name: 'AirPods Pro',
    price: '8,990',
    icon: 'https://cdn-icons-png.flaticon.com/512/10449/10449992.png',
    description: 'หูฟังตัดเสียงรบกวน ระดับพรีเมียม เสียงดีมาก',
  },
  {
    name: 'Apple Watch Series 9',
    price: '13,900',
    icon: 'https://cdn-icons-png.flaticon.com/512/10449/10449994.png',
    description: 'สมาร์ทวอทช์สำหรับสุขภาพ ฟีเจอร์ครบ ออกกำลังกายได้ดี',
  },
  {
    name: 'Canon EOS R5',
    price: '129,900',
    icon: 'https://cdn-icons-png.flaticon.com/512/2920/2920215.png',
    description: 'กล้องฟูลเฟรม 45MP ถ่ายวิดีโอ 8K คุณภาพระดับโปร',
  },
  {
    name: 'PlayStation 5',
    price: '17,990',
    icon: 'https://cdn-icons-png.flaticon.com/512/11647/11647203.png',
    description: 'เครื่องเกมกราฟิกสวย ลื่นไหล รองรับเกมฟอร์มยักษ์เพียบ',
  },
  {
    name: 'Samsung QLED 65"',
    price: '45,990',
    icon: 'https://cdn-icons-png.flaticon.com/512/3659/3659898.png',
    description: 'ทีวีคมชัด 4K HDR สีสด คอนทราสต์สวย',
  },
  {
    name: 'Logitech MX Master 3S',
    price: '3,490',
    icon: 'https://cdn-icons-png.flaticon.com/512/3176/3176376.png',
    description: 'เมาส์ทำงานมือโปร ปุ่มเงียบแม่นยำ ใช้สบายทั้งวัน',
  },
  {
    name: 'Keychron K8 Pro',
    price: '4,290',
    icon: 'https://cdn-icons-png.flaticon.com/512/2920/2920244.png',
    description: 'คีย์บอร์ด Mechanical เสียงดี ปรับแต่งได้',
  },
  {
    name: 'Anker PowerBank 20000mAh',
    price: '1,890',
    icon: 'https://cdn-icons-png.flaticon.com/512/10449/10449997.png',
    description: 'พาวเวอร์แบงค์ชาร์จไว ความจุสูง ใช้ได้นาน',
  },
];

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    backgroundColor: '#4CAF50',
    padding: 20,
    alignItems: 'center',
    marginBottom: 10,
  },
  headerText: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#ffffff',
  },
  subHeaderText: {
    fontSize: 16,
    color: '#ffffff',
    marginTop: 5,
  },
  productCard: {
    backgroundColor: '#ffffff',
    margin: 10,
    padding: 15,
    borderRadius: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  imageBox: {
    width: '100%',
    height: 150,
    backgroundColor: '#e0e0e0',
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
  },
  productImage: {
    width: '100%',
    height: '100%',
    borderRadius: 8,
    resizeMode: 'contain',
  },
  productName: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333333',
    marginBottom: 5,
  },
  productPrice: {
    fontSize: 18,
    fontWeight: '600',
    color: '#4CAF50',
    marginBottom: 5,
  },
  productDescription: {
    fontSize: 14,
    color: '#666666',
  },
  footer: {
    backgroundColor: '#333333',
    padding: 20,
    alignItems: 'center',
    marginTop: 10,
  },
  footerText: {
    fontSize: 14,
    color: '#ffffff',
  },
});
