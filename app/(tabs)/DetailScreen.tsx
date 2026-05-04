import { useLocalSearchParams } from 'expo-router';
import { Handbag, Heart, Search, Star, TextAlignJustify, TrendingDown, User } from 'lucide-react-native';
import React from 'react';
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

export default function detailProduct() {
  const params = useLocalSearchParams();
  
  // Safety check for params.product
  if (!params.product) {
    return (
      <View>
        <Text>Product not found</Text>
      </View>
    );
  }

  const product: ProductType = JSON.parse(params.product as string) as ProductType;
  
  return (
    <View style={styles.mainContainer}>
      <SafeAreaView edges={['top']} >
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
        <View style={styles.categoriesContainer}>
          <Text style={styles.pageTitle}>Women</Text>
          <Text style={styles.pageTitle}>Men</Text>
          <Text style={styles.pageTitle}>Jewelry</Text>
          <Text style={styles.pageTitle}>Electronics</Text>
        </View>
      </SafeAreaView>

      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        <View style={styles.imageContainer}>
          <Image style={styles.productImage} source={{ uri: product.image }} resizeMode="contain"/>
        </View>

        
        <View style={styles.infoSection}>
          <View style={styles.titleRow}>
            <View style={styles.titleTextContainer}>
              <Text style={styles.brandName}>{product.category}</Text>
              <Text style={styles.productTitle}>{product.title}</Text>
            </View>
            <View style={styles.ratingBadge}>
              <Text style={styles.ratingBadgeText}>{product.rating.rate}</Text>
              <Star size={12} fill="#f5c518" color="#f5c518" />
            </View>
          </View>

          <View style={styles.priceRow}>
            <TrendingDown size={22} color="#000" strokeWidth={1.5} />
            <Text style={styles.newPrice}>Rp {(product.price * 16808).toLocaleString('id-ID')}</Text>
            <Text style={styles.oldPrice}>Rp {Math.round(product.price * 16808 * 1.33).toLocaleString('id-ID')}</Text>
            <View style={styles.discountBadge}>
              <Text style={styles.discountText}>-25%</Text>
            </View>
          </View>
        </View>

      </ScrollView>
      
         <View style={styles.bottomBar}>
        <Pressable style={styles.iconButton}>
          <Handbag size={26} color="#666" strokeWidth={1.5} />
        </Pressable>
        <Pressable style={styles.iconButton}>
          <Heart size={26} color="#666" strokeWidth={1.5} />
        </Pressable>
        <Pressable style={styles.addToBagButton}>
          <Text style={styles.buttonText}>Masukkan ke Tas</Text>
        </Pressable>
      </View>
     
    </View>
  );
}

const styles = StyleSheet.create({
  mainContainer: {
    flex: 1,
    backgroundColor: '#f0f0f0',
    
  },

  navbar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 20,
    paddingHorizontal: 25,
  },
  categoriesContainer: {
    flexDirection: 'row',
    gap: 35,
    paddingHorizontal: 25,
    paddingBottom: 15,
  },
  logo: {
    height: 40,
    width: 120,
  },
  navIcons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 25,
  },
  pageTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1a1a1a',
    textTransform: 'uppercase',
  },
  container: {
    flex: 1,
    marginBottom: 80, // Space for the absolute bottom bar
  },
  imageContainer: {
    width: '100%',
    height: 320,
    justifyContent: 'center',
    alignItems: 'center',
  },
  productImage: {
    width: '70%',
    height: '70%',
  },
  infoSection: {
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  titleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 16,
  },
  titleTextContainer: {
    flex: 1,
    paddingRight: 10,
  },
  brandName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1a1a1a',
    textTransform: 'capitalize',
    marginBottom: 6,
  },
  productTitle: {
    fontSize: 16,
    color: '#666',
    lineHeight: 22,
  },
  ratingBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#eee',
    borderRadius: 20,
    paddingHorizontal: 8,
    paddingVertical: 4,
    gap: 4,
  },
  ratingBadgeText: {
    fontSize: 13,
    fontWeight: '700',
    color: '#008080',
  },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginTop: 4,
  },
  newPrice: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#d32f2f',
  },
  oldPrice: {
    fontSize: 13,
    color: '#999',
    textDecorationLine: 'line-through',
  },
  discountBadge: {
    backgroundColor: '#ffebeb',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
  },
  discountText: {
    color: '#d32f2f',
    fontSize: 11,
    fontWeight: '600',
  },
  bottomBar: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    flexDirection: 'row',
    padding: 16,
    paddingBottom: 10, // Account for safe area
    alignItems: 'center',
    gap: 16,
    backgroundColor: '#fff',
    borderTopWidth: 1,
    borderTopColor: '#e0e0e0',
    elevation: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  iconButton: {
    padding: 4,
  },
  addToBagButton: {
    flex: 1,
    backgroundColor: '#222',
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: 'center',
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});