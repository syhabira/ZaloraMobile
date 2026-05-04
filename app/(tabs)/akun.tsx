import { useRouter } from 'expo-router';
import { Handbag, Search, TextAlignJustify, User } from 'lucide-react-native';
import React, { useEffect, useState } from 'react';
import { Image, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

type CategoryType = {
  id: string;
  title: string;
  image: string;
};

export default function index() {
  const router = useRouter();
  const [categories, setCategories] = useState<CategoryType[]>([]);

  useEffect(() => {
    fetch('https://fakestoreapi.com/products')
      .then(response => response.json())
      .then(result => {
        const uniqueCategories = new Map<string, CategoryType>();
        result.forEach((item: any) => {
          if (!uniqueCategories.has(item.category)) {
            uniqueCategories.set(item.category, {
              id: item.category,
              title: item.category, // e.g., "jewelery", "electronics", "men's clothing", "women's clothing"
              image: item.image, // Use the image from the first item found for this category
            });
          }
        });
        setCategories(Array.from(uniqueCategories.values()));
      })
      .catch(error => {
        console.error(error);
      });
  }, []);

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
      </SafeAreaView>
    <View>
      <Text style={styles.toptext}>Dapatkan semua keuntungan dari Zalora dengan membuat akun atau masuk ke akun.</Text>
      <Text style={styles.btntext}>Masuk/Daftar</Text>
    </View>
    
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
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingVertical: 16,
    paddingHorizontal: 16,
  },
  toptext:{
    color:"#6b6b6bff",
    fontSize:16,
    paddingHorizontal:16,
    paddingVertical:16,
  },
  btntext:{
    fontSize:16,
    fontWeight:600,
    textAlign:"center",
    paddingHorizontal:16,
    paddingVertical:16,
    marginHorizontal:16,
    backgroundColor:"#1a1a1a",
    color:"#fff",
    borderRadius:12,
    
  }
});