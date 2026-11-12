-- Demo data (approved restaurants with menus around Kalyan Nagar, Bengaluru, and approved drivers).
-- Restaurant owners log in by OTP with 9876000001..50, drivers with 9877000001..50. Customers are created on first login.
-- Usage: ./seed-demo.sh
\set ON_ERROR_STOP on

\c pepperzo_resturant
INSERT INTO app_users (phone, phone_verified, name, token_version)
SELECT '+9198760' || lpad(n::text, 5, '0'), true, 'Owner ' || n, 0
FROM generate_series(1, 50) n ON CONFLICT (phone) DO NOTHING;

WITH c AS (
  SELECT * FROM (VALUES
    (1, 'Biryani', 'Biryani, Hyderabadi'),
    (2, 'Pizza', 'Pizza, Italian'),
    (3, 'Burgers', 'Burgers, Fast Food'),
    (4, 'Chinese', 'Chinese, Noodles'),
    (5, 'Desserts', 'Desserts, Bakery'),
    (6, 'South Indian', 'South Indian, Dosa')
  ) v(i, kind, cuisines)
)
INSERT INTO restaurants (
  owner_phone, name, legal_name, owner_name, restaurant_type, cuisines, phone, outlets,
  address_line, city, pincode, state, country, latitude, longitude,
  status, created_at, opening_time, closing_time, prep_time_mins, delivery_radius_km, packaging_charge,
  rating, rating_count, auto_accept, eco_packaging, scheduled_orders, takeaway, test_order_done, agreement_accepted)
SELECT
  '+9198760' || lpad(n::text, 5, '0'),
  CASE c.i WHEN 1 THEN 'Hyderabad House ' WHEN 2 THEN 'Pizza Corner ' WHEN 3 THEN 'Burger Hub ' WHEN 4 THEN 'Wok Express ' WHEN 5 THEN 'Sweet Tooth ' ELSE 'Dosa Plaza ' END || n,
  'Legal ' || n, 'Owner ' || n, 'Restaurant', c.cuisines, '+9198760' || lpad(n::text, 5, '0'), 1,
  n || ', 3rd Cross Road, Kalyan Nagar', 'Bengaluru', '560043', 'Karnataka', 'India',
  13.0285 + ((n % 10) - 5) * 0.004, 77.6409 + ((n / 10) - 2) * 0.004,
  'APPROVED', now(), '00:00', '23:59', 20, 10, 10,
  round((3.5 + (n % 15) / 10.0)::numeric, 1), 20 + n, false, false, false, true, true, true
FROM generate_series(1, 50) n JOIN c ON c.i = (n % 6) + 1
ON CONFLICT (owner_phone) DO NOTHING;

INSERT INTO menu_items (restaurant_id, name, description, category, price, veg, available, prep_time_mins)
SELECT r.id, d.name, d.descr, d.cat, d.price, d.veg, true, 15
FROM restaurants r
JOIN (VALUES
  ('Biryani',      'Chicken Biryani',     'Dum-cooked basmati with spiced chicken', 'Biryani', 220, false),
  ('Biryani',      'Veg Biryani',         'Fragrant rice with garden vegetables',   'Biryani', 180, true),
  ('Pizza',        'Margherita Pizza',    'Classic tomato and mozzarella',          'Pizza', 249, true),
  ('Pizza',        'Pepperoni Pizza',     'Loaded with pepperoni',                  'Pizza', 349, false),
  ('Burgers',      'Veg Burger',          'Crispy patty, lettuce and sauce',        'Burgers', 129, true),
  ('Burgers',      'Chicken Burger',      'Grilled chicken and cheese',             'Burgers', 169, false),
  ('Chinese',      'Veg Hakka Noodles',   'Wok tossed noodles',                     'Chinese', 150, true),
  ('Chinese',      'Chicken Fried Rice',  'Fried rice with egg and chicken',        'Chinese', 190, false),
  ('Desserts',     'Gulab Jamun',         'Two warm syrupy dumplings',              'Desserts', 80, true),
  ('Desserts',     'Chocolate Brownie',   'Fudgy brownie',                          'Desserts', 120, true),
  ('South Indian', 'Masala Dosa',         'Crispy dosa with potato masala',         'South Indian', 90, true),
  ('South Indian', 'Idli Vada',           'Soft idli with crisp vada',              'South Indian', 70, true),
  ('Beverages',    'Cold Coffee',         'Chilled and creamy',                     'Beverages', 99, true),
  ('Beverages',    'Fresh Lime Soda',     'Sweet or salted',                        'Beverages', 60, true)
) d(kind, name, descr, cat, price, veg)
  ON (d.kind = split_part(r.cuisines, ',', 1) OR d.kind = 'Beverages')
WHERE r.owner_phone LIKE '+9198760%'
  AND NOT EXISTS (SELECT 1 FROM menu_items m WHERE m.restaurant_id = r.id);

\c pepperzo_driver
INSERT INTO app_users (phone, phone_verified, name, token_version)
SELECT '+9198770' || lpad(n::text, 5, '0'), true, 'Driver ' || n, 0
FROM generate_series(1, 50) n ON CONFLICT (phone) DO NOTHING;

INSERT INTO delivery_partners (full_name, phone, city, vehicle_type, vehicle_number, license_number, status, online, created_at)
SELECT 'Driver ' || n, '+9198770' || lpad(n::text, 5, '0'), 'Bengaluru',
       'BIKE', 'KA01AB' || lpad(n::text, 4, '0'), 'DL' || lpad(n::text, 10, '0'), 'APPROVED', true, now()
FROM generate_series(1, 50) n
WHERE NOT EXISTS (SELECT 1 FROM delivery_partners p WHERE p.phone = '+9198770' || lpad(n::text, 5, '0'));
