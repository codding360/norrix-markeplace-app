import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, Image } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Minus, Plus, Trash2, ShoppingBag } from 'lucide-react-native';
import { Button, Card, CardContent } from '@/components/ui';
import { formatPrice } from '@/lib/utils';

interface CartItem {
  id: string;
  name: string;
  price: number;
  image: string;
  quantity: number;
  seller: string;
}

const mockCartItems: CartItem[] = [
  {
    id: '1',
    name: 'Wireless Bluetooth Headphones',
    price: 79.99,
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=300&h=300&fit=crop',
    quantity: 1,
    seller: 'TechStore',
  },
  {
    id: '2',
    name: 'Organic Cotton T-Shirt',
    price: 24.99,
    image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=300&h=300&fit=crop',
    quantity: 2,
    seller: 'EcoFashion',
  },
  {
    id: '3',
    name: 'Smart Water Bottle',
    price: 45.00,
    image: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=300&h=300&fit=crop',
    quantity: 1,
    seller: 'HealthTech',
  },
];

export default function CartScreen() {
  const insets = useSafeAreaInsets();
  const [cartItems, setCartItems] = React.useState<CartItem[]>(mockCartItems);

  const updateQuantity = (id: string, newQuantity: number) => {
    if (newQuantity === 0) {
      setCartItems(items => items.filter(item => item.id !== id));
    } else {
      setCartItems(items => 
        items.map(item => 
          item.id === id ? { ...item, quantity: newQuantity } : item
        )
      );
    }
  };

  const removeItem = (id: string) => {
    setCartItems(items => items.filter(item => item.id !== id));
  };

  const subtotal = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const shipping = subtotal > 50 ? 0 : 9.99;
  const tax = subtotal * 0.08;
  const total = subtotal + shipping + tax;

  if (cartItems.length === 0) {
    return (
      <View className="flex-1 bg-gray-50">
        <View className="px-4 pb-4 bg-white border-b border-gray-200" style={{ paddingTop: insets.top + 16 }}>
          <Text className="text-2xl font-bold text-gray-900">Shopping Cart</Text>
        </View>
        
        <View className="flex-1 justify-center items-center px-6">
          <ShoppingBag size={64} color="#9CA3AF" />
          <Text className="text-xl font-semibold text-gray-900 mt-4 mb-2">Your cart is empty</Text>
          <Text className="text-gray-600 text-center mb-8">Add some products to get started with your shopping</Text>
          <Button className="px-8">
            <Text>Continue Shopping</Text>
          </Button>
        </View>
      </View>
    );
  }

  return (
    <View className="flex-1 bg-gray-50">
      {/* Header */}
      <View className="px-4 pb-4 bg-white border-b border-gray-200" style={{ paddingTop: insets.top + 16 }}>
        <Text className="text-2xl font-bold text-gray-900">Shopping Cart</Text>
        <Text className="text-gray-600 mt-1">{cartItems.length} items</Text>
      </View>

      <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
        <View className="p-4 space-y-4">
          {cartItems.map((item) => (
            <Card key={item.id} variant="elevated">
              <CardContent className="p-4">
                <View className="flex-row">
                  <Image 
                    source={{ uri: item.image }} 
                    className="w-20 h-20 rounded-lg bg-gray-200"
                    resizeMode="cover"
                  />
                  
                  <View className="flex-1 ml-4">
                    <Text className="text-lg font-semibold text-gray-900 mb-1">
                      {item.name}
                    </Text>
                    <Text className="text-sm text-gray-600 mb-2">
                      Sold by {item.seller}
                    </Text>
                    <Text className="text-lg font-bold text-primary-600">
                      {formatPrice(item.price)}
                    </Text>
                  </View>
                  
                  <TouchableOpacity 
                    onPress={() => removeItem(item.id)}
                    className="p-2"
                  >
                    <Trash2 size={20} color="#EF4444" />
                  </TouchableOpacity>
                </View>
                
                <View className="flex-row items-center justify-between mt-4">
                  <View className="flex-row items-center bg-gray-100 rounded-lg">
                    <TouchableOpacity 
                      onPress={() => updateQuantity(item.id, item.quantity - 1)}
                      className="p-2"
                    >
                      <Minus size={16} color="#374151" />
                    </TouchableOpacity>
                    
                    <Text className="px-4 py-2 font-semibold text-gray-900">
                      {item.quantity}
                    </Text>
                    
                    <TouchableOpacity 
                      onPress={() => updateQuantity(item.id, item.quantity + 1)}
                      className="p-2"
                    >
                      <Plus size={16} color="#374151" />
                    </TouchableOpacity>
                  </View>
                  
                  <Text className="text-lg font-bold text-gray-900">
                    {formatPrice(item.price * item.quantity)}
                  </Text>
                </View>
              </CardContent>
            </Card>
          ))}
        </View>
      </ScrollView>

      {/* Order Summary */}
      <View className="bg-white border-t border-gray-200 p-4" style={{ paddingBottom: insets.bottom + 16 }}>
        <View className="space-y-2 mb-4">
          <View className="flex-row justify-between">
            <Text className="text-gray-600">Subtotal</Text>
            <Text className="font-semibold">{formatPrice(subtotal)}</Text>
          </View>
          
          <View className="flex-row justify-between">
            <Text className="text-gray-600">Shipping</Text>
            <Text className="font-semibold">
              {shipping === 0 ? 'Free' : formatPrice(shipping)}
            </Text>
          </View>
          
          <View className="flex-row justify-between">
            <Text className="text-gray-600">Tax</Text>
            <Text className="font-semibold">{formatPrice(tax)}</Text>
          </View>
          
          <View className="border-t border-gray-200 pt-2">
            <View className="flex-row justify-between">
              <Text className="text-lg font-bold text-gray-900">Total</Text>
              <Text className="text-lg font-bold text-primary-600">{formatPrice(total)}</Text>
            </View>
          </View>
        </View>
        
        {shipping > 0 && (
          <Text className="text-sm text-gray-600 mb-4 text-center">
            Add {formatPrice(50 - subtotal)} more for free shipping
          </Text>
        )}
        
        <Button size="lg" className="w-full">
          <Text>Proceed to Checkout</Text>
        </Button>
      </View>
    </View>
  );
}
