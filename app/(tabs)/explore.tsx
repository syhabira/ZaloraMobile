import { useRouter } from 'expo-router';
import { Handbag, Heart, Search, TextAlignJustify, User } from 'lucide-react-native';
import React, { useEffect, useState } from 'react';
import { Image, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
type ProductType = {
  id: number;
  title: string;
  price: number;
  description: string;
  category: string;
  image: string;
  rating: {
    rate: number;
    count: number;
  };
};

const BRAND_DEALS = [
  { id: 1, name: 'H&M', discount: 'Disc 50% Extra', image: require('../../assets/images/hm.png') },
  { id: 2, name: 'Hush Puppies', discount: 'Women\'s Wear', image: require('../../assets/images/z1.png') },
  { id: 3, name: 'FURLA', discount: 'Men\'s Wear', image: require('../../assets/images/z2.jpg') },
  { id: 4, name: 'seis', discount: 'Electronics Deals', image: require('../../assets/images/z3.jpg') },
  { id: 5, name: 'BUCCHERI', discount: 'Pandora Jewelry', image: require('../../assets/images/zalora.png') },
];

export default function explore() {
  const router = useRouter();
  const [data, setData] = useState<ProductType[]>([]);
  const [favorites, setFavorites] = useState<number[]>([]);

  useEffect(() => {
    fetch('https://fakestoreapi.com/products')
      .then(response => response.json())
      .then(result => {
        setData(result);
      })
      .catch(error => {
        console.error(error);
      });
  }, []);

  const toggleFavorite = (productId: number) => {
    setFavorites(prev => 
      prev.includes(productId) 
        ? prev.filter(id => id !== productId) 
        : [...prev, productId]
    );
  };

  return (
    <View style={styles.mainContainer}>
      <SafeAreaView edges={['top']} style={styles.safeArea}>
        <View style={styles.navbar}>
          <Image 
            source={require('../../assets/images/zalora.png')} 
            style={styles.logo}
            resizeMode="contain"
          />
          <View style={styles.navIcons}>
            <Search strokeWidth={1} size={20}/>
            <User strokeWidth={1} size={20}/>
            <Handbag strokeWidth={1} size={20}/>
            <TextAlignJustify strokeWidth={1} size={20}/>
          </View>
        </View>
        <View>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.categoriesWrapper} contentContainerStyle={styles.categoriesContainer}>
            <Text style={styles.pageTitle}>Women</Text>
            <Text style={styles.pageTitle}>Men</Text>
            <Text style={styles.pageTitle}>Jewelry</Text>
            <Text style={styles.pageTitle}>Electronics</Text>
          </ScrollView>
        </View>
      </SafeAreaView>

      <ScrollView style={styles.scrollView} contentContainerStyle={styles.scrollContent}>
        <Text style={styles.sectionTitle}>Deals Worth Grabbing 🚨⚠️</Text>
        
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.horizontalScrollPadding}>
          <View style={{flexDirection:'row', gap:16}}>
            <Image source={require('../../assets/images/z1.png')} style={styles.banner} resizeMode="cover"/>
            <Image source={require('../../assets/images/z2.jpg')} style={styles.banner} resizeMode="cover"/>
            <Image source={require('../../assets/images/z3.jpg')} style={styles.banner} resizeMode="cover"/>
          </View>
        </ScrollView>

        <ScrollView 
          horizontal 
          showsHorizontalScrollIndicator={false}
          style={styles.brandScrollView}
          contentContainerStyle={styles.horizontalScrollPadding}
        >
          <View style={{flexDirection: 'row', gap: 20}}>
            {BRAND_DEALS.map(brand => (
              <View key={brand.id} style={styles.brandItem}>
                <View style={styles.brandCircle}>
                  <Image source={brand.image} style={styles.brandLogo} resizeMode="contain" />
                </View>
                <Text style={styles.brandDiscount} numberOfLines={2}>{brand.discount}</Text>
              </View>
            ))}
          </View>
        </ScrollView>

        <Text style={styles.sectionTitle}>Kamu Pasti Suka Produk Ini 🤩</Text>

        <ScrollView 
          horizontal 
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={[styles.horizontalScrollPadding, { paddingBottom: 20 }]}
        >
          <View style={{flexDirection: 'row', gap: 16}}>
            {data.map(item => (
              <Pressable 
                key={item.id}
                onPress={() => router.push({
                  pathname: '/DetailScreen',
                  params: { product: JSON.stringify(item) }
                })}
              >
                <View style={styles.card}>
                  <View style={styles.imageSection}>
                    <View style={styles.ratingBadge}>
                      <Text style={styles.ratingText}>★ {item.rating.rate}</Text>
                    </View>
                    <Image
                      source={{ uri: item.image }}
                      style={styles.productImage}
                      resizeMode="contain"
                    />
                  </View>
                  <View style={styles.cardBody}>
                    <View style={styles.brandRow}>
                      <Text style={styles.brandName} numberOfLines={1}>{item.category}</Text>
                      <Pressable onPress={() => toggleFavorite(item.id)}>
                        <Heart 
                          strokeWidth={1.5} 
                          size={20} 
                          color={favorites.includes(item.id) ? "#d32f2f" : "#1a1a1a"} 
                          fill={favorites.includes(item.id) ? "#d32f2f" : "none"}
                        />
                      </Pressable>
                    </View>
                    <Text style={styles.productTitle} numberOfLines={1}>
                      {item.title}
                    </Text>
                    <View style={styles.priceSection}>
                      <Text style={styles.finalPrice}>
                        Rp {(item.price * 16808).toLocaleString('id-ID')}
                      </Text>
                    </View>
                    <View style={styles.bagButton}>
                      <Text style={styles.bagButtonText}>Masukkan ke Tas</Text>
                    </View>
                  </View>
                </View>
              </Pressable>
            ))}
          </View>
        </ScrollView>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  mainContainer: {
    flex: 1,
    backgroundColor: '#f0f0f0',
  },
  safeArea: {
    backgroundColor: '#f0f0f0',
  },
  navbar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 20,
    paddingHorizontal: 25,
    backgroundColor: '#f0f0f0',
  },
  categoriesWrapper: {
    flexGrow: 0,
  },
  categoriesContainer: {
    flexDirection: 'row',
    gap: 25,
    paddingHorizontal: 25,
    alignItems: 'center',
    paddingBottom: 10,
  },
  logo: {
    height: 40,
    width: 120,
  },
  banner: {
    height: 180,
    width: 300,
    borderRadius: 16,
    overflow: 'hidden',
  },
  navIcons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 25,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingVertical: 16,
  },
  horizontalScrollPadding: {
    paddingHorizontal: 25,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#1a1a1a',
    marginTop: 10,
    marginBottom: 16,
    paddingHorizontal: 25,
    textAlign: 'left',
  },
  pageTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1a1a1a',
    marginBottom: 5,
    marginTop: 5,
    textAlign:'center',
    textTransform:'uppercase',
  },
  card: {
    borderRadius: 12,
    width: 180,
    height: 340,
    overflow: 'hidden',
    padding: 0,
  },
  imageSection: {
    height: 180,
    alignItems: 'center',
    justifyContent: 'center',
  },
  productImage: {
    width: '60%',
    height: '60%',
  },
  cardBody: {
    padding: 12,
    flex: 1,
    justifyContent: 'space-between',
  },
  brandRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 9,
  },
  brandName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#000',
    textTransform: 'capitalize',
  },
  productTitle: {
    fontSize: 14,
    color: '#666',
  },
  discountText: {
    fontSize: 14,
    color: '#d32f2f',
    fontWeight: '600',
  },
  priceSection: {
    marginBottom: 8,
  },
  finalPrice: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1a1a1a',
    marginBottom: 4,
  },
  bagButton: {
    borderWidth: 1,
    borderColor: '#1a1a1a',
    borderRadius: 12,
    paddingVertical: 10,
    alignItems: 'center',
    marginTop: 8,
  },
  bagButtonText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#1a1a1a',
  },
  ratingBadge: {
    position: 'absolute',
    top: 16,
    right: 16,
    backgroundColor: 'rgba(0,0,0,0.05)',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 20,
  },
  ratingText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#666',
  },
  brandScrollView: {
    marginVertical: 15,
  },
  brandItem: {
    alignItems: 'center',
    width: 80,
  },
  brandCircle: {
    width: 70,
    height: 70,
    borderRadius: 35,
    backgroundColor: '#000',
    borderWidth: 2,
    borderColor: '#d4af37',
    justifyContent: 'center',
    alignItems: 'center',
    overflow: 'hidden',
  },
  brandLogo: {
    width: '60%',
    height: '60%',
  },
  brandDiscount: {
    fontSize: 12,
    color: '#333',
    textAlign: 'center',
    marginTop: 6,
    fontWeight: '500',
  },
});