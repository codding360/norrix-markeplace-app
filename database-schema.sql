-- Online Marketplace Database Schema
-- Run these SQL commands in your Supabase SQL editor

-- Enable Row Level Security
ALTER DATABASE postgres SET "app.jwt_secret" TO 'your-jwt-secret';

-- Users table (extends Clerk user data)
CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  clerk_id TEXT UNIQUE NOT NULL,
  email TEXT UNIQUE NOT NULL,
  username TEXT UNIQUE NOT NULL,
  full_name TEXT NOT NULL,
  avatar_url TEXT,
  bio TEXT,
  is_seller BOOLEAN DEFAULT FALSE,
  seller_rating DECIMAL(3,2) DEFAULT 0.00,
  seller_reviews_count INTEGER DEFAULT 0,
  address JSONB,
  phone TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Categories table
CREATE TABLE categories (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT UNIQUE NOT NULL,
  description TEXT,
  icon TEXT,
  image_url TEXT,
  parent_id UUID REFERENCES categories(id),
  is_active BOOLEAN DEFAULT TRUE,
  sort_order INTEGER DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Products table
CREATE TABLE products (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  seller_id UUID REFERENCES users(id) ON DELETE CASCADE,
  category_id UUID REFERENCES categories(id),
  name TEXT NOT NULL,
  description TEXT,
  price DECIMAL(10,2) NOT NULL,
  original_price DECIMAL(10,2),
  discount_percentage INTEGER DEFAULT 0,
  images JSONB DEFAULT '[]'::jsonb,
  stock_quantity INTEGER DEFAULT 0,
  sku TEXT UNIQUE,
  weight DECIMAL(8,2),
  dimensions JSONB,
  tags TEXT[],
  is_active BOOLEAN DEFAULT TRUE,
  is_featured BOOLEAN DEFAULT FALSE,
  is_trending BOOLEAN DEFAULT FALSE,
  rating DECIMAL(3,2) DEFAULT 0.00,
  reviews_count INTEGER DEFAULT 0,
  likes_count INTEGER DEFAULT 0,
  views_count INTEGER DEFAULT 0,
  sales_count INTEGER DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Product likes table
CREATE TABLE product_likes (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  product_id UUID REFERENCES products(id) ON DELETE CASCADE,
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  UNIQUE(product_id, user_id)
);

-- Product reviews table
CREATE TABLE product_reviews (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  product_id UUID REFERENCES products(id) ON DELETE CASCADE,
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  rating INTEGER NOT NULL CHECK (rating >= 1 AND rating <= 5),
  title TEXT,
  content TEXT,
  images JSONB DEFAULT '[]'::jsonb,
  is_verified_purchase BOOLEAN DEFAULT FALSE,
  helpful_count INTEGER DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Shopping cart table
CREATE TABLE cart_items (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  product_id UUID REFERENCES products(id) ON DELETE CASCADE,
  quantity INTEGER NOT NULL DEFAULT 1,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  UNIQUE(user_id, product_id)
);

-- Orders table
CREATE TABLE orders (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  order_number TEXT UNIQUE NOT NULL,
  status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'confirmed', 'processing', 'shipped', 'delivered', 'cancelled', 'refunded')),
  subtotal DECIMAL(10,2) NOT NULL,
  tax_amount DECIMAL(10,2) DEFAULT 0,
  shipping_amount DECIMAL(10,2) DEFAULT 0,
  discount_amount DECIMAL(10,2) DEFAULT 0,
  total_amount DECIMAL(10,2) NOT NULL,
  currency TEXT DEFAULT 'USD',
  payment_status TEXT DEFAULT 'pending' CHECK (payment_status IN ('pending', 'paid', 'failed', 'refunded')),
  payment_method TEXT,
  shipping_address JSONB NOT NULL,
  billing_address JSONB,
  notes TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Order items table
CREATE TABLE order_items (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  order_id UUID REFERENCES orders(id) ON DELETE CASCADE,
  product_id UUID REFERENCES products(id),
  seller_id UUID REFERENCES users(id),
  quantity INTEGER NOT NULL,
  unit_price DECIMAL(10,2) NOT NULL,
  total_price DECIMAL(10,2) NOT NULL,
  product_snapshot JSONB, -- Store product details at time of purchase
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Wishlist table
CREATE TABLE wishlist_items (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  product_id UUID REFERENCES products(id) ON DELETE CASCADE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  UNIQUE(user_id, product_id)
);

-- Seller followers table
CREATE TABLE seller_followers (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  follower_id UUID REFERENCES users(id) ON DELETE CASCADE,
  seller_id UUID REFERENCES users(id) ON DELETE CASCADE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  UNIQUE(follower_id, seller_id),
  CHECK (follower_id != seller_id)
);

-- Indexes for better performance
CREATE INDEX idx_products_seller_id ON products(seller_id);
CREATE INDEX idx_products_category_id ON products(category_id);
CREATE INDEX idx_products_created_at ON products(created_at DESC);
CREATE INDEX idx_products_price ON products(price);
CREATE INDEX idx_products_rating ON products(rating DESC);
CREATE INDEX idx_products_is_active ON products(is_active);
CREATE INDEX idx_products_is_featured ON products(is_featured);
CREATE INDEX idx_products_is_trending ON products(is_trending);
CREATE INDEX idx_product_likes_product_id ON product_likes(product_id);
CREATE INDEX idx_product_likes_user_id ON product_likes(user_id);
CREATE INDEX idx_product_reviews_product_id ON product_reviews(product_id);
CREATE INDEX idx_product_reviews_user_id ON product_reviews(user_id);
CREATE INDEX idx_cart_items_user_id ON cart_items(user_id);
CREATE INDEX idx_orders_user_id ON orders(user_id);
CREATE INDEX idx_orders_status ON orders(status);
CREATE INDEX idx_order_items_order_id ON order_items(order_id);
CREATE INDEX idx_order_items_product_id ON order_items(product_id);
CREATE INDEX idx_wishlist_items_user_id ON wishlist_items(user_id);
CREATE INDEX idx_seller_followers_follower_id ON seller_followers(follower_id);
CREATE INDEX idx_seller_followers_seller_id ON seller_followers(seller_id);

-- Functions to update counts
CREATE OR REPLACE FUNCTION update_product_likes_count()
RETURNS TRIGGER AS $$
BEGIN
  IF TG_OP = 'INSERT' THEN
    UPDATE products SET likes_count = likes_count + 1 WHERE id = NEW.product_id;
    RETURN NEW;
  ELSIF TG_OP = 'DELETE' THEN
    UPDATE products SET likes_count = likes_count - 1 WHERE id = OLD.product_id;
    RETURN OLD;
  END IF;
  RETURN NULL;
END;
$$ LANGUAGE plpgsql;

CREATE OR REPLACE FUNCTION update_product_reviews_count_and_rating()
RETURNS TRIGGER AS $$
DECLARE
  avg_rating DECIMAL(3,2);
  review_count INTEGER;
BEGIN
  IF TG_OP = 'INSERT' THEN
    SELECT AVG(rating), COUNT(*) INTO avg_rating, review_count
    FROM product_reviews WHERE product_id = NEW.product_id;
    
    UPDATE products 
    SET reviews_count = review_count, rating = COALESCE(avg_rating, 0)
    WHERE id = NEW.product_id;
    RETURN NEW;
    
  ELSIF TG_OP = 'DELETE' THEN
    SELECT AVG(rating), COUNT(*) INTO avg_rating, review_count
    FROM product_reviews WHERE product_id = OLD.product_id;
    
    UPDATE products 
    SET reviews_count = review_count, rating = COALESCE(avg_rating, 0)
    WHERE id = OLD.product_id;
    RETURN OLD;
    
  ELSIF TG_OP = 'UPDATE' THEN
    SELECT AVG(rating), COUNT(*) INTO avg_rating, review_count
    FROM product_reviews WHERE product_id = NEW.product_id;
    
    UPDATE products 
    SET reviews_count = review_count, rating = COALESCE(avg_rating, 0)
    WHERE id = NEW.product_id;
    RETURN NEW;
  END IF;
  RETURN NULL;
END;
$$ LANGUAGE plpgsql;

CREATE OR REPLACE FUNCTION generate_order_number()
RETURNS TRIGGER AS $$
BEGIN
  NEW.order_number := 'ORD-' || TO_CHAR(NOW(), 'YYYYMMDD') || '-' || LPAD(NEXTVAL('order_number_seq')::TEXT, 6, '0');
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Create sequence for order numbers
CREATE SEQUENCE IF NOT EXISTS order_number_seq START 1;

-- Triggers
CREATE TRIGGER trigger_update_product_likes_count
  AFTER INSERT OR DELETE ON product_likes
  FOR EACH ROW EXECUTE FUNCTION update_product_likes_count();

CREATE TRIGGER trigger_update_product_reviews_count_and_rating
  AFTER INSERT OR DELETE OR UPDATE ON product_reviews
  FOR EACH ROW EXECUTE FUNCTION update_product_reviews_count_and_rating();

CREATE TRIGGER trigger_generate_order_number
  BEFORE INSERT ON orders
  FOR EACH ROW EXECUTE FUNCTION generate_order_number();

-- Row Level Security Policies
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE products ENABLE ROW LEVEL SECURITY;
ALTER TABLE product_likes ENABLE ROW LEVEL SECURITY;
ALTER TABLE product_reviews ENABLE ROW LEVEL SECURITY;
ALTER TABLE cart_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE order_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE wishlist_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE seller_followers ENABLE ROW LEVEL SECURITY;

-- Users policies
CREATE POLICY "Users can view all profiles" ON users FOR SELECT USING (true);
CREATE POLICY "Users can update own profile" ON users FOR UPDATE USING (auth.uid()::text = clerk_id);

-- Categories policies
CREATE POLICY "Anyone can view categories" ON categories FOR SELECT USING (true);

-- Products policies
CREATE POLICY "Anyone can view active products" ON products FOR SELECT USING (is_active = true);
CREATE POLICY "Sellers can view own products" ON products FOR SELECT USING (auth.uid()::text = (SELECT clerk_id FROM users WHERE id = seller_id));
CREATE POLICY "Sellers can create products" ON products FOR INSERT WITH CHECK (auth.uid()::text = (SELECT clerk_id FROM users WHERE id = seller_id));
CREATE POLICY "Sellers can update own products" ON products FOR UPDATE USING (auth.uid()::text = (SELECT clerk_id FROM users WHERE id = seller_id));
CREATE POLICY "Sellers can delete own products" ON products FOR DELETE USING (auth.uid()::text = (SELECT clerk_id FROM users WHERE id = seller_id));

-- Product likes policies
CREATE POLICY "Anyone can view product likes" ON product_likes FOR SELECT USING (true);
CREATE POLICY "Users can manage own product likes" ON product_likes FOR ALL USING (auth.uid()::text = (SELECT clerk_id FROM users WHERE id = user_id));

-- Product reviews policies
CREATE POLICY "Anyone can view product reviews" ON product_reviews FOR SELECT USING (true);
CREATE POLICY "Users can create product reviews" ON product_reviews FOR INSERT WITH CHECK (auth.uid()::text = (SELECT clerk_id FROM users WHERE id = user_id));
CREATE POLICY "Users can update own product reviews" ON product_reviews FOR UPDATE USING (auth.uid()::text = (SELECT clerk_id FROM users WHERE id = user_id));
CREATE POLICY "Users can delete own product reviews" ON product_reviews FOR DELETE USING (auth.uid()::text = (SELECT clerk_id FROM users WHERE id = user_id));

-- Cart items policies
CREATE POLICY "Users can manage own cart" ON cart_items FOR ALL USING (auth.uid()::text = (SELECT clerk_id FROM users WHERE id = user_id));

-- Orders policies
CREATE POLICY "Users can view own orders" ON orders FOR SELECT USING (auth.uid()::text = (SELECT clerk_id FROM users WHERE id = user_id));
CREATE POLICY "Users can create own orders" ON orders FOR INSERT WITH CHECK (auth.uid()::text = (SELECT clerk_id FROM users WHERE id = user_id));
CREATE POLICY "Users can update own orders" ON orders FOR UPDATE USING (auth.uid()::text = (SELECT clerk_id FROM users WHERE id = user_id));

-- Order items policies
CREATE POLICY "Users can view own order items" ON order_items FOR SELECT USING (auth.uid()::text = (SELECT clerk_id FROM users u JOIN orders o ON u.id = o.user_id WHERE o.id = order_id));
CREATE POLICY "Sellers can view sold items" ON order_items FOR SELECT USING (auth.uid()::text = (SELECT clerk_id FROM users WHERE id = seller_id));

-- Wishlist policies
CREATE POLICY "Users can manage own wishlist" ON wishlist_items FOR ALL USING (auth.uid()::text = (SELECT clerk_id FROM users WHERE id = user_id));

-- Seller followers policies
CREATE POLICY "Anyone can view seller followers" ON seller_followers FOR SELECT USING (true);
CREATE POLICY "Users can manage own seller follows" ON seller_followers FOR ALL USING (auth.uid()::text = (SELECT clerk_id FROM users WHERE id = follower_id));

-- Insert sample categories
INSERT INTO categories (name, description, icon, image_url) VALUES
('Electronics', 'Electronic devices and gadgets', 'smartphone', 'https://images.unsplash.com/photo-1468495244123-6c6c332eeece?w=300&h=200&fit=crop'),
('Fashion', 'Clothing, shoes, and accessories', 'shirt', 'https://images.unsplash.com/photo-1445205170230-053b83016050?w=300&h=200&fit=crop'),
('Home & Garden', 'Home improvement and garden supplies', 'home', 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=300&h=200&fit=crop'),
('Gaming', 'Video games and gaming accessories', 'gamepad-2', 'https://images.unsplash.com/photo-1493711662062-fa541adb3fc8?w=300&h=200&fit=crop'),
('Books', 'Books and educational materials', 'book', 'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=300&h=200&fit=crop'),
('Sports & Outdoors', 'Sports equipment and outdoor gear', 'dumbbell', 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=300&h=200&fit=crop'),
('Automotive', 'Car parts and automotive accessories', 'car', 'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=300&h=200&fit=crop'),
('Art & Crafts', 'Art supplies and craft materials', 'palette', 'https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?w=300&h=200&fit=crop');

-- Views for easier querying
CREATE VIEW product_details AS
SELECT 
  p.*,
  c.name as category_name,
  u.username as seller_username,
  u.full_name as seller_name,
  u.seller_rating,
  u.seller_reviews_count
FROM products p
LEFT JOIN categories c ON p.category_id = c.id
LEFT JOIN users u ON p.seller_id = u.id;

CREATE VIEW order_details AS
SELECT 
  o.*,
  u.username,
  u.full_name,
  u.email
FROM orders o
LEFT JOIN users u ON o.user_id = u.id;