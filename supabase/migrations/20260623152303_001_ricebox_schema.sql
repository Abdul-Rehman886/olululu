-- Menu Categories
CREATE TYPE menu_category AS ENUM ('rice_boxes', 'add_ons', 'deals');

-- Menu Items Table
CREATE TABLE menu_items (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  description TEXT,
  price INTEGER NOT NULL,
  category menu_category NOT NULL,
  image_url TEXT,
  is_available BOOLEAN DEFAULT true,
  is_featured BOOLEAN DEFAULT false,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Enable RLS
ALTER TABLE menu_items ENABLE ROW LEVEL SECURITY;

-- RLS Policies for menu_items (public read, admin write)
CREATE POLICY "menu_items_public_select" ON menu_items FOR SELECT
  TO public USING (true);

CREATE POLICY "menu_items_authenticated_insert" ON menu_items FOR INSERT
  TO authenticated WITH CHECK (true);

CREATE POLICY "menu_items_authenticated_update" ON menu_items FOR UPDATE
  TO authenticated USING (true) WITH CHECK (true);

CREATE POLICY "menu_items_authenticated_delete" ON menu_items FOR DELETE
  TO authenticated USING (true);

-- Orders Table
CREATE TABLE orders (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL,
  total_amount INTEGER NOT NULL,
  status TEXT DEFAULT 'pending',
  payment_method TEXT,
  delivery_address TEXT,
  phone TEXT,
  notes TEXT,
  coupon_code TEXT,
  discount INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Enable RLS
ALTER TABLE orders ENABLE ROW LEVEL SECURITY;

-- RLS Policies for orders
CREATE POLICY "orders_own_select" ON orders FOR SELECT
  TO authenticated USING (auth.uid() = user_id);

CREATE POLICY "orders_own_insert" ON orders FOR INSERT
  TO authenticated WITH CHECK (auth.uid() = user_id);

CREATE POLICY "orders_own_update" ON orders FOR UPDATE
  TO authenticated USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);

-- Order Items Table
CREATE TABLE order_items (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  order_id UUID NOT NULL REFERENCES orders(id) ON DELETE CASCADE,
  menu_item_id UUID REFERENCES menu_items(id),
  quantity INTEGER NOT NULL,
  price INTEGER NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Enable RLS
ALTER TABLE order_items ENABLE ROW LEVEL SECURITY;

-- RLS Policies for order_items
CREATE POLICY "order_items_select" ON order_items FOR SELECT
  TO authenticated USING (
    EXISTS (SELECT 1 FROM orders WHERE orders.id = order_items.order_id AND orders.user_id = auth.uid())
  );

CREATE POLICY "order_items_insert" ON order_items FOR INSERT
  TO authenticated WITH CHECK (
    EXISTS (SELECT 1 FROM orders WHERE orders.id = order_items.order_id AND orders.user_id = auth.uid())
  );

-- Coupons Table
CREATE TABLE coupons (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  code TEXT UNIQUE NOT NULL,
  discount_type TEXT NOT NULL,
  discount_value INTEGER NOT NULL,
  min_order INTEGER DEFAULT 0,
  max_uses INTEGER,
  used_count INTEGER DEFAULT 0,
  expires_at TIMESTAMPTZ,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Enable RLS
ALTER TABLE coupons ENABLE ROW LEVEL SECURITY;

-- RLS Policies for coupons
CREATE POLICY "coupons_public_select" ON coupons FOR SELECT
  TO public USING (is_active = true);

CREATE POLICY "coupons_authenticated_insert" ON coupons FOR INSERT
  TO authenticated WITH CHECK (true);

CREATE POLICY "coupons_authenticated_update" ON coupons FOR UPDATE
  TO authenticated USING (true) WITH CHECK (true);

-- Reviews Table
CREATE TABLE reviews (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL,
  rating INTEGER NOT NULL CHECK (rating >= 1 AND rating <= 5),
  comment TEXT,
  is_approved BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Enable RLS
ALTER TABLE reviews ENABLE ROW LEVEL SECURITY;

-- RLS Policies for reviews
CREATE POLICY "reviews_public_select" ON reviews FOR SELECT
  TO public USING (is_approved = true);

CREATE POLICY "reviews_authenticated_insert" ON reviews FOR INSERT
  TO authenticated WITH CHECK (auth.uid() = user_id);

-- Insert Menu Items
INSERT INTO menu_items (name, description, price, category, image_url, is_featured) VALUES
-- Rice Boxes
('Chicken Pulao', 'Aromatic basmati rice cooked with tender chicken pieces and traditional spices', 500, 'rice_boxes', 'https://images.pexels.com/photos/7398035/pexels-photo-7398035.jpeg', true),
('Chicken Biryani', 'Layered biryani with succulent chicken, fragrant rice, and secret spice blend', 500, 'rice_boxes', 'https://images.pexels.com/photos/7398035/pexels-photo-7398035.jpeg', true),
('BBQ Chicken Rice', 'Smoky BBQ chicken served over fluffy rice with special sauce', 595, 'rice_boxes', 'https://images.pexels.com/photos/7398035/pexels-photo-7398035.jpeg', false),
('Ruz Bukhari Chicken Rice', 'Authentic Bukhari style rice with tender chicken', 595, 'rice_boxes', 'https://images.pexels.com/photos/7398035/pexels-photo-7398035.jpeg', false),
('Mutton Kebab Rice', 'Premium mutton kebabs served with aromatic rice', 745, 'rice_boxes', 'https://images.pexels.com/photos/7398035/pexels-photo-7398035.jpeg', true),
('Kofta Biryani', 'Traditional kofta biryani with spiced meatballs', 500, 'rice_boxes', 'https://images.pexels.com/photos/7398035/pexels-photo-7398035.jpeg', false),
('Singaporean Rice', 'Asian-inspired rice with vegetables and special sauce', 650, 'rice_boxes', 'https://images.pexels.com/photos/7398035/pexels-photo-7398035.jpeg', false),
('Chicken Shami Kebab Rice', 'Tender shami kebabs with fragrant rice', 400, 'rice_boxes', 'https://images.pexels.com/photos/7398035/pexels-photo-7398035.jpeg', false),

-- Add-ons
('Chicken Shami Kebab', 'Extra tender chicken shami kebab', 100, 'add_ons', 'https://images.pexels.com/photos/7398035/pexels-photo-7398035.jpeg', false),
('Drink (345ml)', 'Refreshing cold drink', 85, 'add_ons', 'https://images.pexels.com/photos/7398035/pexels-photo-7398035.jpeg', false),
('Chicken Piece', 'Extra juicy chicken piece', 150, 'add_ons', 'https://images.pexels.com/photos/7398035/pexels-photo-7398035.jpeg', false),
('Raita', 'Creamy yogurt dip with cucumber and spices', 85, 'add_ons', 'https://images.pexels.com/photos/7398035/pexels-photo-7398035.jpeg', false),
('Mutton Shami Kebab', 'Premium mutton shami kebab', 350, 'add_ons', 'https://images.pexels.com/photos/7398035/pexels-photo-7398035.jpeg', false),
('Salad', 'Fresh garden salad with dressing', 85, 'add_ons', 'https://images.pexels.com/photos/7398035/pexels-photo-7398035.jpeg', false),

-- Deals
('Personal Box', 'Perfect for one - 1 rice box, 1 drink, 1 raita', 785, 'deals', 'https://images.pexels.com/photos/7398035/pexels-photo-7398035.jpeg', true),
('Couple Pack', 'Great for two - 2 rice boxes, 2 drinks, salad, raita', 1495, 'deals', 'https://images.pexels.com/photos/7398035/pexels-photo-7398035.jpeg', true),
('Triple Treat', 'For three hungry people - 3 rice boxes, 3 drinks, 2 salads, raita', 2145, 'deals', 'https://images.pexels.com/photos/7398035/pexels-photo-7398035.jpeg', false),
('Family Feast', 'Family special - 4 rice boxes, 4 drinks, 2 salads, 2 raitas, chicken kebab', 2775, 'deals', 'https://images.pexels.com/photos/7398035/pexels-photo-7398035.jpeg', true);

-- Insert Sample Reviews
INSERT INTO reviews (user_id, rating, comment) VALUES
('00000000-0000-0000-0000-000000000001', 5, 'The best biryani in Lahore! Absolutely loved the flavors.'),
('00000000-0000-0000-0000-000000000002', 5, 'Amazing rice quality and generous portions. Will order again!'),
('00000000-0000-0000-0000-000000000003', 4, 'Great taste and quick delivery. Highly recommended.'),
('00000000-0000-0000-0000-000000000004', 5, 'Family Feast deal is excellent value for money. Everyone loved it!'),
('00000000-0000-0000-0000-000000000005', 5, 'Authentic homemade taste. The Chicken Pulao is divine!');

-- Insert Sample Coupons
INSERT INTO coupons (code, discount_type, discount_value, min_order, is_active) VALUES
('WELCOME10', 'percentage', 10, 500, true),
('RICE50', 'fixed', 50, 1000, true),
('FAMILY', 'percentage', 15, 2000, true);