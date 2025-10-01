import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, Image, TextInput, FlatList } from 'react-native';
import { Search, Grid3X3, Smartphone, Shirt, Home as HomeIcon, Gamepad2, Book, Dumbbell, Car, Palette } from 'lucide-react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Card, CardContent, Input } from '@/components/ui';
import { formatPrice } from '@/lib/utils';

interface Category {
  id: string;
  name: string;
  icon: React.ReactNode;
  productCount: number;
  image: string;
}

interface Product {
  id: string;
  name: string;
  price: number;
  image: string;
  rating: number;
  reviews: number;
  category: string;
}

function CategoryCard({ category, onPress }: { category: Category; onPress: () => void }) {
  return (
    <TouchableOpacity onPress={onPress} className="w-32 mr-4">
      <Card variant="elevated">
        <CardContent className="p-4 items-center">
          <View className="w-12 h-12 bg-primary-100 rounded-full items-center justify-center mb-3">
            {category.icon}
          </View>
          <Text className="text-sm font-semibold text-gray-900 text-center mb-1">
            {category.name}
          </Text>
          <Text className="text-xs text-gray-600 text-center">
            {category.productCount} items
          </Text>
        </CardContent>
      </Card>
    </TouchableOpacity>
  );
}

function ProductCard({ product, onPress }: { product: Product; onPress: () => void }) {
  return (
    <TouchableOpacity onPress={onPress} className="w-40 mr-4">
      <Card variant="elevated">
        <CardContent className="p-0">
          <Image 
            source={{ uri: product.image }}
            className="w-full h-32 rounded-t-lg bg-gray-200"
            resizeMode="cover"
          />
          <View className="p-3">
            <Text className="text-sm font-semibold text-gray-900 mb-1" numberOfLines={2}>
              {product.name}
            </Text>
            <Text className="text-lg font-bold text-primary-600 mb-1">
              {formatPrice(product.price)}
            </Text>
            <View className="flex-row items-center">
              <Text className="text-xs text-yellow-600 mr-1">★</Text>
              <Text className="text-xs text-gray-600">
                {product.rating} ({product.reviews})
              </Text>
            </View>
          </View>
        </CardContent>
      </Card>
    </TouchableOpacity>
  );
}

export default function DiscoveryScreen() {
  const insets = useSafeAreaInsets();
  const [searchQuery, setSearchQuery] = useState<string>('');

  const categories: Category[] = [
    {
      id: '1',
      name: 'Electronics',
      icon: <Smartphone size={24} color="#0EA5E9" />,
      productCount: 1234,
      image: 'https://images.unsplash.com/photo-1468495244123-6c6c332eeece?w=300&h=200&fit=crop',
    },
    {
      id: '2',
      name: 'Fashion',
      icon: <Shirt size={24} color="#0EA5E9" />,
      productCount: 2567,
      image: 'https://images.unsplash.com/photo-1445205170230-053b83016050?w=300&h=200&fit=crop',
    },
    {
      id: '3',
      name: 'Home & Garden',
      icon: <HomeIcon size={24} color="#0EA5E9" />,
      productCount: 987,
      image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=300&h=200&fit=crop',
    },
    {
      id: '4',
      name: 'Gaming',
      icon: <Gamepad2 size={24} color="#0EA5E9" />,
      productCount: 456,
      image: 'https://images.unsplash.com/photo-1493711662062-fa541adb3fc8?w=300&h=200&fit=crop',
    },
    {
      id: '5',
      name: 'Books',
      icon: <Book size={24} color="#0EA5E9" />,
      productCount: 789,
      image: 'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=300&h=200&fit=crop',
    },
    {
      id: '6',
      name: 'Sports',
      icon: <Dumbbell size={24} color="#0EA5E9" />,
      productCount: 654,
      image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=300&h=200&fit=crop',
    },
    {
      id: '7',
      name: 'Automotive',
      icon: <Car size={24} color="#0EA5E9" />,
      productCount: 321,
      image: 'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=300&h=200&fit=crop',
    },
    {
      id: '8',
      name: 'Art & Crafts',
      icon: <Palette size={24} color="#0EA5E9" />,
      productCount: 432,
      image: 'https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?w=300&h=200&fit=crop',
    },
  ];

  const featuredProducts: Product[] = [
    {
      id: '1',
      name: 'Wireless Bluetooth Headphones',
      price: 79.99,
      image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=300&h=300&fit=crop',
      rating: 4.5,
      reviews: 128,
      category: 'Electronics',
    },
    {
      id: '2',
      name: 'Premium Cotton T-Shirt',
      price: 24.99,
      image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=300&h=300&fit=crop',
      rating: 4.3,
      reviews: 89,
      category: 'Fashion',
    },
    {
      id: '3',
      name: 'Smart Water Bottle',
      price: 45.00,
      image: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=300&h=300&fit=crop',
      rating: 4.7,
      reviews: 203,
      category: 'Sports',
    },
    {
      id: '4',
      name: 'Mechanical Gaming Keyboard',
      price: 129.99,
      image: 'https://images.unsplash.com/photo-1541140532154-b024d705b90a?w=300&h=300&fit=crop',
      rating: 4.8,
      reviews: 156,
      category: 'Gaming',
    },
    {
      id: '5',
      name: 'Minimalist Desk Lamp',
      price: 89.99,
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=300&fit=crop',
      rating: 4.4,
      reviews: 67,
      category: 'Home & Garden',
    },
  ];

  const handleCategoryPress = (categoryId: string) => {
    console.log('Navigate to category:', categoryId);
  };

  const handleProductPress = (productId: string) => {
    console.log('Navigate to product:', productId);
  };

  return (
    <View className="flex-1 bg-gray-50">
      {/* Header */}
      <View className="bg-white border-b border-gray-200 px-4 pb-4" style={{ paddingTop: insets.top + 16 }}>
        <Text className="text-2xl font-bold text-gray-900 mb-4">Discovery</Text>
        
        {/* Search Bar */}
        <View className="flex-row items-center bg-gray-100 rounded-lg px-3 py-2">
          <Search size={20} color="#6B7280" />
          <TextInput
            className="flex-1 ml-3 text-base text-gray-900"
            placeholder="Search products, categories..."
            value={searchQuery}
            onChangeText={setSearchQuery}
            placeholderTextColor="#9CA3AF"
          />
        </View>
      </View>

      <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
        {/* Categories Section */}
        <View className="py-6">
          <View className="flex-row items-center px-4 mb-4">
            <Grid3X3 size={20} color="#0EA5E9" />
            <Text className="text-lg font-semibold text-gray-900 ml-2">Categories</Text>
          </View>
          
          <ScrollView 
            horizontal 
            showsHorizontalScrollIndicator={false}
            className="pl-4"
          >
            {categories.map((category) => (
              <CategoryCard 
                key={category.id} 
                category={category} 
                onPress={() => handleCategoryPress(category.id)} 
              />
            ))}
          </ScrollView>
        </View>

        {/* Featured Products */}
        <View className="py-6">
          <Text className="text-lg font-semibold text-gray-900 px-4 mb-4">Featured Products</Text>
          
          <ScrollView 
            horizontal 
            showsHorizontalScrollIndicator={false}
            className="pl-4"
          >
            {featuredProducts.map((product) => (
              <ProductCard 
                key={product.id} 
                product={product} 
                onPress={() => handleProductPress(product.id)} 
              />
            ))}
          </ScrollView>
        </View>

        {/* Popular Categories Grid */}
        <View className="px-4 pb-6">
          <Text className="text-lg font-semibold text-gray-900 mb-4">Popular Categories</Text>
          
          <View className="flex-row flex-wrap justify-between">
            {categories.slice(0, 6).map((category) => (
              <TouchableOpacity 
                key={category.id}
                onPress={() => handleCategoryPress(category.id)}
                className="w-[48%] mb-4"
              >
                <Card variant="elevated">
                  <CardContent className="p-0">
                    <Image 
                      source={{ uri: category.image }}
                      className="w-full h-24 rounded-t-lg bg-gray-200"
                      resizeMode="cover"
                    />
                    <View className="p-3">
                      <View className="flex-row items-center mb-2">
                        {category.icon}
                        <Text className="text-sm font-semibold text-gray-900 ml-2">
                          {category.name}
                        </Text>
                      </View>
                      <Text className="text-xs text-gray-600">
                        {category.productCount} products
                      </Text>
                    </View>
                  </CardContent>
                </Card>
              </TouchableOpacity>
            ))}
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

