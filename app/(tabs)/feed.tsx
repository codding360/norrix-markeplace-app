import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, Image, RefreshControl } from 'react-native';
import { Heart, ShoppingCart, Star, TrendingUp, Clock, Tag } from 'lucide-react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Card, CardContent, Badge } from '@/components/ui';
import { formatPrice } from '@/lib/utils';

interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  image: string;
  rating: number;
  reviews: number;
  category: string;
  seller: string;
  isNew?: boolean;
  isTrending?: boolean;
  discount?: number;
  likes: number;
  isLiked?: boolean;
}

interface ProductCardProps {
  product: Product;
  onPress: () => void;
}

function ProductCard({ product, onPress }: ProductCardProps) {
  const [isLiked, setIsLiked] = React.useState<boolean>(product.isLiked || false);
  const [likesCount, setLikesCount] = React.useState<number>(product.likes);

  const handleLike = async () => {
    const newLikedState = !isLiked;
    setIsLiked(newLikedState);
    setLikesCount(prev => newLikedState ? prev + 1 : prev - 1);
  };

  const handleAddToCart = () => {
    console.log('Add to cart:', product.id);
  };

  return (
    <TouchableOpacity onPress={onPress} className="mb-4">
      <Card variant="elevated">
        <CardContent className="p-0">
          <View className="relative">
            <Image 
              source={{ uri: product.image }}
              className="w-full h-48 rounded-t-lg bg-gray-200"
              resizeMode="cover"
            />
            
            {/* Badges */}
            <View className="absolute top-3 left-3 flex-row">
              {product.isNew && (
                <Badge variant="success" size="sm" className="mr-2">
                  <Text>New</Text>
                </Badge>
              )}
              {product.isTrending && (
                <Badge variant="info" size="sm">
                  <Text>Trending</Text>
                </Badge>
              )}
              {product.discount && (
                <Badge variant="error" size="sm" className="ml-2">
                  <Text>-{product.discount}%</Text>
                </Badge>
              )}
            </View>
            
            {/* Like Button */}
            <TouchableOpacity 
              onPress={handleLike}
              className="absolute top-3 right-3 w-8 h-8 bg-white/90 rounded-full items-center justify-center"
            >
              <Heart 
                size={16} 
                color={isLiked ? '#EF4444' : '#6B7280'} 
                fill={isLiked ? '#EF4444' : 'none'}
              />
            </TouchableOpacity>
          </View>
          
          <View className="p-4">
            {/* Category & Seller */}
            <View className="flex-row items-center justify-between mb-2">
              <Text className="text-xs text-primary-600 font-medium">
                {product.category}
              </Text>
              <Text className="text-xs text-gray-500">
                by {product.seller}
              </Text>
            </View>
            
            {/* Product Name */}
            <Text className="text-lg font-semibold text-gray-900 mb-2" numberOfLines={2}>
              {product.name}
            </Text>
            
            {/* Rating */}
            <View className="flex-row items-center mb-3">
              <Star size={14} color="#F59E0B" fill="#F59E0B" />
              <Text className="text-sm text-gray-600 ml-1">
                {product.rating} ({product.reviews} reviews)
              </Text>
            </View>
            
            {/* Price */}
            <View className="flex-row items-center justify-between mb-3">
              <View className="flex-row items-center">
                <Text className="text-xl font-bold text-primary-600">
                  {formatPrice(product.price)}
                </Text>
                {product.originalPrice && (
                  <Text className="text-sm text-gray-500 line-through ml-2">
                    {formatPrice(product.originalPrice)}
                  </Text>
                )}
              </View>
            </View>
            
            {/* Actions */}
            <View className="flex-row items-center justify-between">
              <View className="flex-row items-center">
                <Heart size={16} color={isLiked ? '#EF4444' : '#6B7280'} />
                <Text className="text-sm text-gray-600 ml-1">
                  {likesCount}
                </Text>
              </View>
              
              <TouchableOpacity 
                onPress={handleAddToCart}
                className="bg-primary-600 px-4 py-2 rounded-lg flex-row items-center"
              >
                <ShoppingCart size={16} color="white" />
                <Text className="text-white font-semibold ml-2">Add to Cart</Text>
              </TouchableOpacity>
            </View>
          </View>
        </CardContent>
      </Card>
    </TouchableOpacity>
  );
}

export default function FeedScreen() {
  const insets = useSafeAreaInsets();
  const [refreshing, setRefreshing] = React.useState(false);

  const mockProducts: Product[] = [
    {
      id: '1',
      name: 'Wireless Bluetooth Headphones with Noise Cancellation',
      price: 79.99,
      originalPrice: 99.99,
      image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=300&fit=crop',
      rating: 4.5,
      reviews: 128,
      category: 'Electronics',
      seller: 'TechStore',
      isNew: true,
      isTrending: true,
      discount: 20,
      likes: 45,
      isLiked: false,
    },
    {
      id: '2',
      name: 'Premium Organic Cotton T-Shirt',
      price: 24.99,
      image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&h=300&fit=crop',
      rating: 4.3,
      reviews: 89,
      category: 'Fashion',
      seller: 'EcoFashion',
      isNew: false,
      isTrending: false,
      likes: 32,
      isLiked: true,
    },
    {
      id: '3',
      name: 'Smart Water Bottle with Temperature Display',
      price: 45.00,
      image: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=400&h=300&fit=crop',
      rating: 4.7,
      reviews: 203,
      category: 'Sports & Outdoors',
      seller: 'HealthTech',
      isNew: false,
      isTrending: true,
      likes: 67,
      isLiked: false,
    },
    {
      id: '4',
      name: 'Mechanical Gaming Keyboard RGB Backlit',
      price: 129.99,
      originalPrice: 159.99,
      image: 'https://images.unsplash.com/photo-1541140532154-b024d705b90a?w=400&h=300&fit=crop',
      rating: 4.8,
      reviews: 156,
      category: 'Gaming',
      seller: 'GameGear',
      isNew: true,
      isTrending: false,
      discount: 19,
      likes: 89,
      isLiked: false,
    },
    {
      id: '5',
      name: 'Minimalist LED Desk Lamp with Wireless Charging',
      price: 89.99,
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=300&fit=crop',
      rating: 4.4,
      reviews: 67,
      category: 'Home & Garden',
      seller: 'ModernHome',
      isNew: false,
      isTrending: false,
      likes: 23,
      isLiked: false,
    },
  ];

  const onRefresh = React.useCallback(() => {
    setRefreshing(true);
    setTimeout(() => {
      setRefreshing(false);
    }, 2000);
  }, []);

  const handleProductPress = (productId: string) => {
    console.log('Navigate to product:', productId);
  };

  return (
    <View className="flex-1 bg-gray-50">
      {/* Header */}
      <View className="bg-white border-b border-gray-200 px-4 pb-4" style={{ paddingTop: insets.top + 16 }}>
        <View className="flex-row items-center justify-between mb-4">
          <Text className="text-2xl font-bold text-gray-900">Marketplace</Text>
          <View className="flex-row items-center">
            <TrendingUp size={20} color="#0EA5E9" />
            <Text className="text-sm text-primary-600 ml-1 font-medium">Trending Now</Text>
          </View>
        </View>
        
        {/* Quick Stats */}
        <View className="flex-row justify-between">
          <View className="items-center">
            <Text className="text-lg font-bold text-gray-900">2.5K+</Text>
            <Text className="text-xs text-gray-600">Products</Text>
          </View>
          <View className="items-center">
            <Text className="text-lg font-bold text-gray-900">150+</Text>
            <Text className="text-xs text-gray-600">Sellers</Text>
          </View>
          <View className="items-center">
            <Text className="text-lg font-bold text-gray-900">4.8★</Text>
            <Text className="text-xs text-gray-600">Rating</Text>
          </View>
          <View className="items-center">
            <Text className="text-lg font-bold text-gray-900">24/7</Text>
            <Text className="text-xs text-gray-600">Support</Text>
          </View>
        </View>
      </View>

      <ScrollView 
        className="flex-1 px-4"
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
      >
        {/* Featured Section */}
        <View className="py-4">
          <View className="flex-row items-center mb-4">
            <Tag size={18} color="#0EA5E9" />
            <Text className="text-lg font-semibold text-gray-900 ml-2">Featured Products</Text>
            <View className="flex-row items-center ml-auto">
              <Clock size={14} color="#6B7280" />
              <Text className="text-xs text-gray-600 ml-1">Updated 2h ago</Text>
            </View>
          </View>
          
          {mockProducts.map((product) => (
            <ProductCard 
              key={product.id} 
              product={product} 
              onPress={() => handleProductPress(product.id)} 
            />
          ))}
        </View>
      </ScrollView>
    </View>
  );
}

