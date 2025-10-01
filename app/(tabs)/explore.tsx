import React, { useState } from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity, Image, TextInput, FlatList } from 'react-native';
import { Search, TrendingUp, Hash } from 'lucide-react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useQuery } from '@tanstack/react-query';
import { db } from '@/lib/supabase';
import { Post } from '@/types/database';

interface GridPostProps {
  post: Post;
  onPress: () => void;
}

function GridPost({ post, onPress }: GridPostProps) {
  return (
    <TouchableOpacity style={styles.gridItem} onPress={onPress}>
      <Image 
        source={{ uri: post.image_url || 'https://via.placeholder.com/150' }}
        style={styles.gridImage}
        resizeMode="cover"
      />
      <View style={styles.gridOverlay}>
        <Text style={styles.gridLikes}>{post.likes_count}</Text>
      </View>
    </TouchableOpacity>
  );
}

interface TrendingTagProps {
  tag: string;
  count: number;
}

function TrendingTag({ tag, count }: TrendingTagProps) {
  return (
    <TouchableOpacity style={styles.trendingTag}>
      <Hash color="#0ea5e9" size={16} />
      <View style={styles.tagInfo}>
        <Text style={styles.tagName}>{tag}</Text>
        <Text style={styles.tagCount}>{count} posts</Text>
      </View>
    </TouchableOpacity>
  );
}

export default function ExploreScreen() {
  const insets = useSafeAreaInsets();
  const [searchQuery, setSearchQuery] = useState<string>('');
  
  const { data: posts, isLoading } = useQuery({
    queryKey: ['explore-posts'],
    queryFn: () => db.getPosts(50, 0),
  });

  // Mock data for development
  const mockPosts: Post[] = [
    {
      id: '1',
      user_id: '1',
      content: 'Beautiful landscape',
      image_url: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=150&h=150&fit=crop',
      likes_count: 45,
      comments_count: 8,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    },
    {
      id: '2',
      user_id: '2',
      content: 'City vibes',
      image_url: 'https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=150&h=150&fit=crop',
      likes_count: 32,
      comments_count: 12,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    },
    {
      id: '3',
      user_id: '3',
      content: 'Food photography',
      image_url: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?w=150&h=150&fit=crop',
      likes_count: 67,
      comments_count: 15,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    },
    {
      id: '4',
      user_id: '4',
      content: 'Nature walk',
      image_url: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=150&h=150&fit=crop',
      likes_count: 28,
      comments_count: 6,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    },
    {
      id: '5',
      user_id: '5',
      content: 'Art and creativity',
      image_url: 'https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?w=150&h=150&fit=crop',
      likes_count: 89,
      comments_count: 23,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    },
    {
      id: '6',
      user_id: '6',
      content: 'Travel memories',
      image_url: 'https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=150&h=150&fit=crop',
      likes_count: 156,
      comments_count: 34,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    },
  ];

  const trendingTags = [
    { tag: 'nature', count: 1234 },
    { tag: 'photography', count: 987 },
    { tag: 'travel', count: 756 },
    { tag: 'food', count: 543 },
    { tag: 'art', count: 432 },
  ];

  const displayPosts = posts || mockPosts;

  const handlePostPress = (postId: string) => {
    // Navigate to post detail
    console.log('Navigate to post:', postId);
  };

  const renderGridPost = ({ item }: { item: Post }) => (
    <GridPost 
      post={item} 
      onPress={() => handlePostPress(item.id)} 
    />
  );

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={[styles.header, { paddingTop: insets.top + 12 }]}>
        <Text style={styles.headerTitle}>Explore</Text>
        
        {/* Search Bar */}
        <View style={styles.searchContainer}>
          <Search color="#6b7280" size={20} style={styles.searchIcon} />
          <TextInput
            style={styles.searchInput}
            placeholder="Search posts, users, tags..."
            value={searchQuery}
            onChangeText={setSearchQuery}
            placeholderTextColor="#9ca3af"
          />
        </View>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Trending Section */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <TrendingUp color="#0ea5e9" size={20} />
            <Text style={styles.sectionTitle}>Trending</Text>
          </View>
          
          <ScrollView 
            horizontal 
            showsHorizontalScrollIndicator={false}
            style={styles.trendingContainer}
          >
            {trendingTags.map((item, index) => (
              <TrendingTag key={index} tag={item.tag} count={item.count} />
            ))}
          </ScrollView>
        </View>

        {/* Posts Grid */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Discover</Text>
          
          <FlatList
            data={displayPosts}
            renderItem={renderGridPost}
            numColumns={3}
            scrollEnabled={false}
            style={styles.grid}
            columnWrapperStyle={styles.gridRow}
            ItemSeparatorComponent={() => <View style={styles.gridSeparator} />}
          />
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f9fafb',
  },
  header: {
    backgroundColor: '#ffffff',
    paddingHorizontal: 16,
    paddingBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#e5e7eb',
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#111827',
    marginBottom: 16,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f3f4f6',
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  searchIcon: {
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    color: '#374151',
  },
  content: {
    flex: 1,
  },
  section: {
    marginBottom: 24,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#111827',
    marginLeft: 8,
  },
  trendingContainer: {
    paddingLeft: 16,
  },
  trendingTag: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#ffffff',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 12,
    marginRight: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  tagInfo: {
    marginLeft: 8,
  },
  tagName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111827',
  },
  tagCount: {
    fontSize: 12,
    color: '#6b7280',
    marginTop: 2,
  },
  grid: {
    paddingHorizontal: 16,
  },
  gridRow: {
    justifyContent: 'space-between',
  },
  gridItem: {
    width: '32%',
    aspectRatio: 1,
    position: 'relative',
  },
  gridImage: {
    width: '100%',
    height: '100%',
    borderRadius: 8,
  },
  gridOverlay: {
    position: 'absolute',
    bottom: 8,
    right: 8,
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
  },
  gridLikes: {
    color: '#ffffff',
    fontSize: 12,
    fontWeight: '600',
  },
  gridSeparator: {
    height: 8,
  },
});