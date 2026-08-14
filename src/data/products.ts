import { Product, Review } from '@/types';
import { productImage, productGallery, avatar } from '@/utils/images';
import { getDiscountPercent } from '@/utils/formatters';
import { categories } from './categories';
import { brands } from './brands';

// ===== Seed product templates per category =====
// name, brand, base MRP, weight/quantity
interface Template {
  name: string;
  brand: string;
  mrp: number;
  qty: string;
  desc: string;
  spec: Record<string, string>;
  highlights: string[];
  color?: string[];
  size?: string[];
  subCategory?: string;
}

const TEMPLATES: Record<string, Template[]> = {
  'mobiles-accessories': [
    { name: '5G Smartphone', brand: 'Samsung', mrp: 34999, qty: '1 Unit', spec: { Display: '6.5" AMOLED', Camera: '50MP + 12MP', RAM: '8GB', Storage: '128GB', Battery: '5000mAh' }, highlights: ['120Hz AMOLED', '50MP camera', '5000mAh battery'], desc: 'Next-gen 5G smartphone with a stunning edge-to-edge AMOLED display and pro-grade camera.' },
    { name: 'Pro Max 15', brand: 'Apple', mrp: 129999, qty: '1 Unit', spec: { Display: '6.7" Super Retina', Chip: 'A17 Pro', Camera: '48MP Triple', Battery: 'All-day' }, highlights: ['Titanium body', 'A17 Pro chip', 'Pro camera system'], desc: 'The ultimate flagship with an aerospace-grade titanium design and the fastest chip yet.' },
    { name: 'Nord 5G', brand: 'OnePlus', mrp: 27999, qty: '1 Unit', spec: { Display: '6.4" Fluid AMOLED', Camera: '64MP', RAM: '8GB', Battery: '4500mAh' }, highlights: ['OxygenOS', '65W fast charge', 'Clean design'], desc: 'Mid-range champion with superb fast charging and a clean, fluid OS.' },
    { name: '108MP Camera Phone', brand: 'Xiaomi', mrp: 18999, qty: '1 Unit', spec: { Display: '6.6" LCD', Camera: '108MP', RAM: '6GB', Battery: '5000mAh' }, highlights: ['108MP main', 'Large battery', 'Value for money'], desc: 'Huge 108MP sensor and all-day battery at an unbelievable price.' },
    { name: 'Magnetic Power Bank 20K', brand: 'Janzo', mrp: 2999, qty: '1 Unit', spec: { Capacity: '20000mAh', Output: '20W PD', Ports: '2 USB + USB-C', Weight: '340g' }, highlights: ['Fast 20W output', 'Dual output', 'LED indicator'], desc: 'Slim, pocket-friendly 20000mAh power bank with USB-C fast charging.' },
    { name: '100W Fast Charger', brand: 'Realme', mrp: 999, qty: '1 Adapter', spec: { Output: '100W', Type: 'USB-C', Pin: 'UK Type', Fast: 'SuperVOOC' }, highlights: ['100W SuperVOOC', 'Overheat protection', 'Compact design'], desc: 'Blazing 100W wall charger that takes your phone from 0 to 50% in minutes.' },
    { name: 'Tempered Glass Guard', brand: 'Janzo', mrp: 199, qty: '2 Pack', spec: { Hardness: '9H', Type: 'Full Coverage', Features: 'Anti-scratch' }, highlights: ['9H hardened', 'Crystal clear', 'Easy install'], desc: 'Ultra-thin 9H tempered glass with anti-shatter and oleophobic coating.' },
    { name: 'Wireless Earbuds', brand: 'boAt', mrp: 1999, qty: '1 Pair', spec: { Battery: '40h with case', Bluetooth: '5.3', Driver: '10mm', Mic: 'ENC' }, highlights: ['40h playtime', 'ENC calls', 'IPX5'], desc: 'Immersive wireless earbuds with deep bass and crystal-clear calls.' },
  ],
  'computers-laptops': [
    { name: 'Ultrabook 14"', brand: 'Dell', mrp: 74999, qty: '1 Unit', spec: { CPU: 'Intel i7', RAM: '16GB', Storage: '512GB SSD', Display: '14" FHD+', Weight: '1.2kg' }, highlights: ['Thin & light', '16GB RAM', '512GB SSD'], desc: 'Premium ultrabook delivering powerful performance in a feather-light chassis.' },
    { name: 'Gaming Laptop', brand: 'Lenovo', mrp: 89999, qty: '1 Unit', spec: { CPU: 'Ryzen 7', GPU: 'RTX 4060', RAM: '16GB', Display: '15.6" 165Hz' }, highlights: ['RTX 4060', '165Hz display', 'RGB keyboard'], desc: 'A gaming beast with RTX graphics and a blazing 165Hz display.' },
    { name: 'Performance Notebook', brand: 'HP', mrp: 59999, qty: '1 Unit', spec: { CPU: 'Intel i5', RAM: '16GB', Storage: '512GB SSD', Display: '15.6"' }, highlights: ['Intel i5', '16GB RAM', 'Backlit keys'], desc: 'All-rounder notebook for work and everyday multitasking.' },
    { name: 'Mechanical Keyboard', brand: 'Janzo', mrp: 3499, qty: '1 Unit', spec: { Switch: 'Red', Backlight: 'RGB', Layout: 'TKL', Connectivity: 'USB-C' }, highlights: ['RGB backlight', 'Hot-swappable', 'Durable keys'], desc: 'Compact RGB mechanical keyboard with satisfying tactile red switches.' },
    { name: '27" 4K Monitor', brand: 'Dell', mrp: 32999, qty: '1 Unit', spec: { Size: '27"', Res: '4K UHD', Panel: 'IPS', Refresh: '60Hz' }, highlights: ['4K UHD', 'IPS panel', 'Comfort view'], desc: 'Studio-grade 4K IPS monitor with flawless color accuracy for creators.' },
    { name: 'Wireless Mouse', brand: 'Janzo', mrp: 799, qty: '1 Unit', spec: { Sensor: '1600 DPI', Battery: '12 Months', Connect: '2.4GHz', Buttons: '6' }, highlights: ['Silent clicks', 'Long battery', 'Ergonomic'], desc: 'Silent-click ergonomic mouse with a year of battery life.' },
  ],
  'fashion-men': [
    { name: 'Slim Fit Shirt', brand: 'Levi\'s', mrp: 1999, qty: '1 Piece', spec: { Fabric: 'Cotton', Fit: 'Slim', Sleeve: 'Full', Pattern: 'Solid' }, highlights: ['Pure cotton', 'Wrinkle-free', 'Breathable'], desc: 'Crisp slim-fit cotton shirt, perfect for work or weekends.', size: ['S', 'M', 'L', 'XL', 'XXL'], color: ['White', 'Blue', 'Black'] },
    { name: 'Plain T-Shirt', brand: 'Janzo', mrp: 499, qty: '1 Piece', spec: { Fabric: 'Combed Cotton', Fit: 'Regular', Sleeve: 'Half' }, highlights: ['Ultra-soft', 'Comfort fit', 'Fade-resistant'], desc: 'Everyday essential combed cotton tee with a premium feel.', size: ['S', 'M', 'L', 'XL'], color: ['Black', 'White', 'Navy'] },
    { name: 'Slim Jeans', brand: 'Levi\'s', mrp: 2499, qty: '1 Piece', spec: { Fabric: 'Denim Stretch', Fit: 'Slim', Rise: 'Mid', Wash: 'Dark' }, highlights: ['Stretch denim', 'Durable stitch', 'Modern fit'], desc: 'Modern slim-fit stretch denim with a clean dark wash.', size: ['28', '30', '32', '34', '36'], color: ['Blue', 'Black'] },
    { name: 'Cotton Kurti', brand: 'Janzo', mrp: 899, qty: '1 Piece', spec: { Fabric: 'Cotton', Fit: 'Regular', Pattern: 'Solid' }, highlights: ['Soft cotton', 'Easy care', 'Classic style'], desc: 'Comfortable everyday kurta in breathable premium cotton.', size: ['S', 'M', 'L', 'XL'], color: ['White', 'Beige'] },
    { name: 'Classic Blazer', brand: 'Janzo', mrp: 3999, qty: '1 Piece', spec: { Fabric: 'Poly-wool', Fit: 'Tailored', Color: 'Navy' }, highlights: ['Tailored fit', 'Stain resistant', 'Versatile'], desc: 'Sharp tailored blazer that elevates any formal outfit.', size: ['M', 'L', 'XL'], color: ['Navy', 'Charcoal'] },
  ],
  'fashion-women': [
    { name: 'Floral Kurta Set', brand: 'Janzo', mrp: 1499, qty: '1 Piece', spec: { Fabric: 'Rayon', Fit: 'Regular', Sleeve: 'Three-quarter' }, highlights: ['Elegant floral', 'Breathable rayon', 'Full set'], desc: 'Beautiful floral kurta set with matching bottoms.', size: ['S', 'M', 'L', 'XL'], color: ['Peach', 'Teal'] },
    { name: 'Printed Maxi Dress', brand: 'Janzo', mrp: 1799, qty: '1 Piece', spec: { Fabric: 'Crepe', Fit: 'Flared', Length: 'Maxi' }, highlights: ['Flattering flare', 'Soft crepe', 'Vibrant print'], desc: 'Breezy printed maxi dress for every sunny day.', size: ['S', 'M', 'L'], color: ['Multi', 'Blue'] },
    { name: 'Saree Elegance', brand: 'Janzo', mrp: 2999, qty: '1 Piece', spec: { Fabric: 'Silk Blend', Length: '6.3m', Includes: 'Blouse Piece' }, highlights: ['Rich silk blend', 'With blouse', 'Premium finish'], desc: 'Timeless silk-blend saree with a luxurious sheen.', color: ['Maroon', 'Green'] },
    { name: 'Casual Top', brand: 'Levi\'s', mrp: 999, qty: '1 Piece', spec: { Fabric: 'Cotton Blend', Fit: 'Relaxed', Sleeve: 'Short' }, highlights: ['Easy fit', 'Soft fabric', 'Everyday wear'], desc: 'Relaxed everyday top in breathable, soft cotton blend.', size: ['S', 'M', 'L', 'XL'], color: ['Pink', 'Grey'] },
  ],
  'shoes-footwear': [
    { name: 'Air Runner Sneakers', brand: 'Nike', mrp: 5999, qty: '1 Pair', spec: { Sole: 'Rubber', Upper: 'Mesh', Type: 'Running' }, highlights: ['Lightweight', 'Cushioned sole', 'Breathable'], desc: 'Featherlight running sneakers with responsive cushioning.', size: ['7', '8', '9', '10', '11'], color: ['White', 'Black'] },
    { name: 'Classic Sneakers', brand: 'Adidas', mrp: 4499, qty: '1 Pair', spec: { Upper: 'Leather', Sole: 'Rubber', Style: 'Classic' }, highlights: ['Premium leather', 'Retro style', 'Durable'], desc: 'Iconic classic silhouette crafted from premium leather.', size: ['7', '8', '9', '10'], color: ['White', 'Grey'] },
    { name: 'Sport Trainers', brand: 'Puma', mrp: 2999, qty: '1 Pair', spec: { Upper: 'Knitted', Type: 'Training' }, highlights: ['Flexible knit', 'Grippy outsole', 'Sporty'], desc: 'Flexible knitted trainers built for both gym and street.', size: ['7', '8', '9', '10'], color: ['Black', 'Blue'] },
    { name: 'Casual Loafers', brand: 'Janzo', mrp: 1299, qty: '1 Pair', spec: { Upper: 'Synthetic', Style: 'Loafer' }, highlights: ['Slip-on', 'Soft lining', 'Comfort sole'], desc: 'Easy slip-on loafers for a polished casual look.', size: ['8', '9', '10'], color: ['Brown', 'Black'] },
    { name: 'Running Shoes', brand: 'Reebok', mrp: 3499, qty: '1 Pair', spec: { Upper: 'Mesh', Sole: 'Foam' }, highlights: ['Energy return', 'Breathable', 'Light'], desc: 'High-energy running shoes with responsive foam.', size: ['7', '8', '9', '10', '11'], color: ['Black', 'Red'] },
  ],
  'beauty-personal-care': [
    { name: 'Shampoo 650ml', brand: 'Himalaya', mrp: 399, qty: '650 ml', spec: { Type: 'Anti-Hair Fall', Volume: '650ml', For: 'All Hair Types' }, highlights: ['Herbal formula', 'Anti-hairfall', 'Daily use'], desc: 'Daily herbal shampoo that strengthens hair from root to tip.' },
    { name: 'Body Lotion 400ml', brand: 'Nivea', mrp: 349, qty: '400 ml', spec: { Type: 'Deep Moisture', Skin: 'Dry' }, highlights: ['24h moisture', 'Fast absorbing', 'Soft skin'], desc: 'Deeply moisturizing body lotion for soft, smooth skin.' },
    { name: 'Electric Trimmer', brand: 'Janzo', mrp: 1499, qty: '1 Unit', spec: { Blades: 'Titanium', Battery: '90 min', Washable: 'Yes' }, highlights: ['Titanium blades', '90 min runtime', 'Washable'], desc: 'Precision personal groomer with titanium blades.' },
    { name: 'Deodorant Spray', brand: 'Nivea', mrp: 249, qty: '200 ml', spec: { Type: 'Men', Fragrance: 'Sport' }, highlights: ['48h protection', 'Fresh scent', 'No residue'], desc: 'Long-lasting 48h protection with a sporty fresh scent.' },
    { name: 'Men\'s Gift Set', brand: 'Janzo', mrp: 1999, qty: '1 Set', spec: { Includes: 'Body Wash + Deo + Perfume' }, highlights: ['Complete set', 'Gift-ready', 'Premium box'], desc: 'The ultimate grooming gift set for men.' },
  ],
  'health-wellness': [
    { name: 'Protein Powder 1kg', brand: 'Himalaya', mrp: 2499, qty: '1 kg', spec: { Type: 'Whey', Flavour: 'Chocolate', Protein: '24g/serving' }, highlights: ['24g protein', 'Low sugar', '40 servings'], desc: 'Premium whey protein for muscle growth and recovery.' },
    { name: 'Premium Multivitamin', brand: 'Himalaya', mrp: 599, qty: '60 Tablets', spec: { Type: 'Daily', Count: '60' }, highlights: ['60 tablets', 'Daily nutrition', 'Easy to swallow'], desc: 'Daily multivitamin to support immunity and vitality.' },
    { name: 'Yoga Mat Premium', brand: 'Janzo', mrp: 999, qty: '1 Unit', spec: { Material: 'TPE', Thickness: '6mm', Size: '183x61cm' }, highlights: ['6mm non-slip', 'Eco TPE', 'Carry strap'], desc: 'High-density non-slip yoga mat with free carrying strap.' },
    { name: 'Digital Weight Scale', brand: 'Janzo', mrp: 1499, qty: '1 Unit', spec: { Capacity: '180kg', Accuracy: '±100g', Display: 'LED' }, highlights: ['High precision', 'Body metrics', 'Tempered glass'], desc: 'Smart body composition scale with LED display and sensors.' },
  ],
  'grocery': [
    { name: 'Basmati Rice 5kg', brand: 'Nestle', mrp: 749, qty: '5 kg', spec: { Brand: 'India Gate', Type: 'Basmati', Pack: '5kg' }, highlights: ['Long grain', 'Aged basmati', 'Non-sticky'], desc: 'Premium aged basmati rice for fluffy, aromatic meals.' },
    { name: 'DIY Wheat Flour', brand: 'Aashirvaad', mrp: 240, qty: '5 kg', spec: { Type: 'Whole Wheat', Pack: '5kg' }, highlights: ['High gluten', 'Soft rotis', 'Stone milled'], desc: 'Stone-milled whole wheat atta for soft, fluffy rotis.' },
    { name: 'Sunflower Oil 1L', brand: 'Fortune', mrp: 170, qty: '1 L', spec: { Type: 'Refined', Pack: '1L' }, highlights: ['Light & healthy', 'High smoke point', '100% pure'], desc: 'Refined sunflower oil for everyday healthy cooking.' },
    { name: 'Spices Combo Pack', brand: 'MDH', mrp: 349, qty: '6 Packs', spec: { Includes: 'Turmeric, Chilli, Coriander & more' }, highlights: ['Popular mixes', 'Aroma fresh', '6 spices'], desc: 'Six essential spice packs for a fully stocked kitchen.' },
    { name: 'Sugar Free - 600 Tablets', brand: 'Janzo', mrp: 399, qty: '600 Tablets', spec: { Type: 'Stevia', Count: '600' }, highlights: ['Zero calories', 'Stevia plant', '600 counts'], desc: 'Naturally sweet stevia tablets with zero calories.' },
    { name: 'Farm Fresh Milk 1L', brand: 'Amul', mrp: 66, qty: '1 L', spec: { Type: 'Tonned', Fat: '3%', Pack: '1L' }, highlights: ['Farm fresh', 'Pasteurized', 'High quality'], desc: 'Creamy farm-fresh toned milk, delivered chilled.' },
  ],
  'fresh-fruits': [
    { name: 'Red Apples 1kg', brand: 'Fresh Harv', mrp: 199, qty: '1 kg', spec: { Origin: 'Shimla', Type: 'Red' }, highlights: ['Crisp & juicy', 'Premium grade', 'Fresh pick'], desc: 'Crisp Shimla red apples, handpicked and packed fresh.' },
    { name: 'Banana Robusta 6pcs', brand: 'Fresh Harv', mrp: 60, qty: '6 Pieces', spec: { Type: 'Robusta', Count: '6' }, highlights: ['Energy boost', 'Naturally sweet', 'Ripe ready'], desc: 'Naturally sweet robusta bananas for a healthy energy boost.' },
    { name: 'Sweet Mango 1kg', brand: 'Farm Fresh', mrp: 249, qty: '1 kg', spec: { Type: 'Alphonso' }, highlights: ['Alphonso', 'Juicy & sweet', 'Premium'], desc: 'Premium Alphonso mangoes bursting with sweetness.' },
    { name: 'Mixed Berries 200g', brand: 'Fresh Harv', mrp: 299, qty: '200 g', spec: { Includes: 'Blueberry, Strawberry, Raspberry' }, highlights: ['Antioxidant rich', 'Fresh frozen', 'Ready to eat'], desc: 'Antioxidant-packed mixed berries, perfect for smoothies.' },
  ],
  dairy: [
    { name: 'Homogenized Milk 500ml', brand: 'Amul', mrp: 29, qty: '500 ml', spec: { Fat: '3%', Pack: '500ml' }, highlights: ['Farm fresh', 'Creamy', 'Daily use'], desc: 'Creamy farm-fresh homogenized milk.' },
    { name: 'Curd Fresh 400g', brand: 'Amul', mrp: 40, qty: '400 g', spec: { Type: 'Fresh', Set: 'Creamy' }, highlights: ['Creamy set', 'Probiotic', 'Fresh daily'], desc: 'Creamy probiotic curd, set fresh daily.' },
    { name: 'Italian Cheese 200g', brand: 'Amul', mrp: 180, qty: '200 g', spec: { Type: 'Pizza Blend', Pack: '200g' }, highlights: ['Melts perfectly', 'Pizza blend', 'Stretch'], desc: 'Perfectly melting pizza cheese blend for home cooks.' },
    { name: 'Salted Butter 500g', brand: 'Amul', mrp: 290, qty: '500 g', spec: { Type: 'Salted', Pack: '500g' }, highlights: ['Creamy', 'Rich taste', 'Baking ready'], desc: 'Rich, creamy salted butter for everyday use and baking.' },
  ],
  'home-kitchen': [
    { name: 'Nonstick Cookware Set', brand: 'Prestige', mrp: 2999, qty: '5 Pieces', spec: { Includes: 'Kadai, Fry Pan, Lids', Coating: 'Nonstick' }, highlights: ['PTFE-free', '5 pieces', 'Even heating'], desc: 'Five-piece nonstick cookware set for effortless cooking.' },
    { name: 'Stainless Steel Bottle', brand: 'Janzo', mrp: 599, qty: '1 L', spec: { Material: 'Steel', Capacity: '1L', Insulated: '12h' }, highlights: ['12h insulation', 'Leak-proof', 'BPA free'], desc: 'Insulated stainless steel bottle keeps drinks cold 12h.' },
    { name: 'Electric Kettle', brand: 'Prestige', mrp: 1199, qty: '1.5 L', spec: { Capacity: '1.5L', Power: '1500W', Auto: 'Cut-off' }, highlights: ['Fast boil', 'Auto cut-off', 'BPA free'], desc: 'Fast-boiling electric kettle with safety auto shut-off.' },
    { name: 'Mixer Grinder 750W', brand: 'Prestige', mrp: 2499, qty: '1 Unit', spec: { Power: '750W', Jars: '3', Speed: '3' }, highlights: ['750W motor', '3 jars', 'Durable blades'], desc: 'Powerful 3-jar mixer grinder for every kitchen need.' },
  ],
  'fashion-kids': [
    { name: 'Kids Outfit Set', brand: 'Janzo', mrp: 999, qty: '1 Set', spec: { Age: '3-5', Includes: 'Top + Bottom' }, highlights: ['Soft cotton', 'Colorful', 'Easy wear'], desc: 'Cute and comfy kids two-piece outfit in soft cotton.', size: ['2-3Y', '4-5Y', '6-7Y'], color: ['Blue', 'Pink'] },
    { name: 'Infant Bodysuit 3pc', brand: 'Janzo', mrp: 799, qty: '3 Pieces', spec: { Age: '0-12M', Material: 'Cotton' }, highlights: ['Snap buttons', 'Ultra-soft', '3 designs'], desc: 'Ultra-soft infant bodysuits with convenient snap buttons.' },
  ],
  'smart-home': [
    { name: 'Smart Speaker', brand: 'boAt', mrp: 3499, qty: '1 Unit', spec: { Assistant: 'Alexa', Sound: '360°', Power: '20W' }, highlights: ['Alexa built-in', '360 sound', 'Compact'], desc: 'Compact smart speaker with Alexa and 360° room-filling sound.' },
    { name: 'WiFi Smart Plug', brand: 'Janzo', mrp: 999, qty: '1 Unit', spec: { Protocol: 'WiFi 2.4GHz', App: 'Voice control' }, highlights: ['Voice control', 'Scheduling', 'Energy monitor'], desc: 'Control any appliance from your phone with this smart plug.' },
  ],
  watches: [
    { name: 'Analog Gold Watch', brand: 'Titan', mrp: 4999, qty: '1 Unit', spec: { Movement: 'Quartz', Water: '30m', Case: 'Steel' }, highlights: ['Gold tone', 'Quartz precision', 'Steel case'], desc: 'Elegant gold-tone analog watch with a polished steel case.' },
    { name: 'Sports Chronograph', brand: 'Casio', mrp: 3499, qty: '1 Unit', spec: { Movement: 'Quartz', Water: '100m', Style: 'Chronograph' }, highlights: ['100m water', 'Stopwatch', 'Durable'], desc: 'Rugged chronograph sports watch, water-resistant to 100m.' },
    { name: 'Smart Watch Series 6', brand: 'boAt', mrp: 2999, qty: '1 Unit', spec: { Display: 'AMOLED', Battery: '7 days', Health: 'HR + SpO2' }, highlights: ['AMOLED', '7-day battery', 'HR + SpO2'], desc: 'Feature-packed AMOLED smartwatch with health tracking.' },
  ],
  'sports-fitness': [
    { name: 'Adjustable Dumbbell', brand: 'Janzo', mrp: 1999, qty: '1 Pair', spec: { Weight: '2-10kg', Type: 'Adjustable' }, highlights: ['Adjustable', 'Non-slip grip', 'Compact'], desc: 'Space-saving adjustable dumbbells from 2kg to 10kg.' },
    { name: 'Kettlebell 12kg', brand: 'Janzo', mrp: 1599, qty: '12 kg', spec: { Weight: '12kg', Coating: 'Vinyl' }, highlights: ['Vinyl coated', 'Comfort grip', 'Sturdy'], desc: 'Vinyl-coated kettlebell for versatile strength training.' },
    { name: 'Resistance Bands Set', brand: 'Janzo', mrp: 699, qty: '5 Bands', spec: { Includes: '5 levels', Material: 'Latex' }, highlights: ['5 resistance levels', 'Carry bag', 'Durable'], desc: 'Five-level resistance band set with free carry bag.' },
    { name: 'Cricket Bat English', brand: 'Janzo', mrp: 2499, qty: '1 Unit', spec: { Grade: 'English Willow', Size: 'Full' }, highlights: ['English willow', 'Perfect balance', 'Knock-in'], desc: 'Full-size English willow cricket bat with perfect balance.' },
  ],
  'toys-games': [
    { name: 'Buildable Blocks 500pc', brand: 'Janzo', mrp: 1499, qty: '500 Pieces', spec: { Pieces: '500', Age: '6+' }, highlights: ['500 pieces', 'STEM learning', 'Storage box'], desc: '500-piece building block set with storage and ideas book.' },
    { name: 'Remote Control Car', brand: 'Janzo', mrp: 1999, qty: '1 Unit', spec: { Speed: '20km/h', Battery: 'Rechargeable', Scale: '1:18' }, highlights: ['20km/h speed', 'Rechargeable', '1:18 scale'], desc: 'High-speed off-road RC car with rechargeable battery.' },
    { name: 'Family Board Game', brand: 'Janzo', mrp: 899, qty: '1 Unit', spec: { Players: '2-6', Age: '8+' }, highlights: ['Family fun', 'Quick play', '2-6 players'], desc: 'Classic strategy board game for hours of family fun.' },
  ],
  books: [
    { name: 'Bestseller Fiction', brand: 'Penguin', mrp: 599, qty: '1 Book', spec: { Binding: 'Paperback', Pages: '320' }, highlights: ['Award-winning', '320 pages', 'Bestseller'], desc: 'A gripping bestselling novel that keeps you turning pages.' },
    { name: 'Self-Help Guide', brand: 'Harper', mrp: 399, qty: '1 Book', spec: { Binding: 'Hardcover', Pages: '256' }, highlights: ['Life-changing', 'Actionable', 'Bestseller'], desc: 'Practical self-help guide to build better habits.' },
    { name: 'Espresso Book Machine Kit', brand: 'Janzo', mrp: 899, qty: '1 Unit', spec: { Type: 'Coffee Maker', Capacity: '2 Cup' }, highlights: ['Creamy foam', 'Easy use', 'Compact'], desc: 'Brew rich, frothy espresso at home in minutes.' },
    { name: 'Children\'s Story Pack', brand: 'Scholastic', mrp: 499, qty: '4 Books', spec: { Age: '3-7', Books: '4' }, highlights: ['Illustrated', '4 books', 'Reading fun'], desc: 'A delightful 4-book illustrated story pack for kids.' },
  ],
  'pet-supplies': [
    { name: 'Dog Food 4kg', brand: 'Pedigree', mrp: 1299, qty: '4 kg', spec: { Pet: 'Dog', Flavour: 'Chicken', Age: 'Adult' }, highlights: ['Complete nutrition', 'Chicken flavour', '4kg'], desc: 'Complete and balanced adult dog food, chicken flavour.' },
    { name: 'Cat Food 2kg', brand: 'Whiskas', mrp: 899, qty: '2 kg', spec: { Pet: 'Cat', Flavour: 'Ocean Fish' }, highlights: ['Ocean fish', 'Balanced', '2kg'], desc: 'Balanced nutrition for adult cats with ocean fish.' },
    { name: 'Pet Grooming Kit', brand: 'Janzo', mrp: 799, qty: '1 Set', spec: { Includes: 'Brush, Clipper, Comb' }, highlights: ['Complete set', 'Gentle', 'Easy use'], desc: 'Complete at-home grooming kit to keep pets tidy.' },
  ],
  'musical-instruments': [
    { name: 'Acoustic Guitar', brand: 'Janzo', mrp: 4499, qty: '1 Unit', spec: { Body: 'Dreadnought', String: 'Steel' }, highlights: ['Rich tone', 'Steel strings', 'Case included'], desc: 'Full dreadnought acoustic guitar with a warm, rich tone.' },
    { name: 'Digital Keyboard 61 key', brand: 'Casio', mrp: 9999, qty: '1 Unit', spec: { Keys: '61', Sounds: '200', Polyphony: '32' }, highlights: ['61 keys', '200 sounds', 'Learning mode'], desc: '61-key digital keyboard with 200 sounds and learning mode.' },
  ],
  'gaming': [
    { name: 'Gaming Headset', brand: 'boAt', mrp: 2499, qty: '1 Unit', spec: { Driver: '50mm', Mic: 'Noise cancelling', RGB: 'Yes' }, highlights: ['7.1 surround', 'RGB', 'Noise-cancel mic'], desc: '7.1 surround gaming headset with RGB and noise-cancelling mic.' },
    { name: 'Wireless Controller', brand: 'Sony', mrp: 4999, qty: '1 Unit', spec: { Type: 'Wireless', Compatibility: 'PC/Console', Battery: '15h' }, highlights: ['Low latency', '15h battery', 'Ergonomic'], desc: 'Low-latency wireless controller for console and PC gaming.' },
  ],
  'home-decor': [
    { name: 'Canvas Wall Art', brand: 'Janzo', mrp: 1499, qty: '1 Set', spec: { Size: '40x30cm', Pieces: '3', Style: 'Abstract' }, highlights: ['Gallery print', '3 pieces', 'Easy hang'], desc: 'Set of 3 modern abstract canvas prints for a stylish wall.' },
    { name: 'Decorative Cushion', brand: 'Janzo', mrp: 499, qty: '1 Unit', spec: { Size: '18x18"', Fill: 'Microfiber' }, highlights: ['Soft microfiber', 'Vibrant print', 'Removable cover'], desc: 'Vibrant decorative cushion with a removable cover.' },
    { name: 'Table Lamp', brand: 'Janzo', mrp: 1199, qty: '1 Unit', spec: { Base: 'Wood', Shade: 'Fabric', Bulb: 'LED incl.' }, highlights: ['Warm glow', 'Wooden base', 'LED included'], desc: 'Elegant table lamp with warm ambient glow for cozy spaces.' },
  ],
};

// Build product count via flattened template expansion
function buildProducts(): Product[] {
  const everything: Product[] = [];
  let idx = 0;

/**
   * Deterministic primary image URL for a product.
   * Uses the reliable `images.unsplash.com` photo CDN (real, stable photo IDs)
   * instead of the deprecated `source.unsplash.com` service which often fails.
   * The URL is keyed by the product name hash, so the image NEVER changes.
   */
  const buildImageUrl = (category: string, brand: string, name: string): string =>
    productImage({ category, brand, name, size: 800 });

  const mkReviews = (pid: string, name: string, rating: number): Review[] => {
    const names = ['Priya S', 'Aravind K', 'Meena R', 'Vikram T', 'Divya L', 'Rahul M', 'Sneha P', 'Karthik J'];
    const count = 3 + (idx % 4);
    return Array.from({ length: count }, (_, i) => {
      const v = names[(idx + i) % names.length];
      const star = Math.max(3, Math.min(5, Math.round(rating + (i % 2 ? -0.5 : 0.5))));
      return {
        id: `r-${pid}-${i}`,
        userId: `u-${idx + i}`,
        userName: v,
        userAvatar: avatar(`${name}-${i}`),
        rating: star,
        title: star >= 5 ? 'Excellent product!' : star >= 4 ? 'Really good' : 'Good value',
        comment: star >= 5 ? 'Very happy with this purchase. High quality and fast delivery.' : 'Decent product for the price. Works as expected.',
        date: new Date(Date.now() - (i * 86400000 * 4)).toISOString(),
        helpful: 5 + (idx % 20),
        verified: true,
      };
    });
  };

  for (const cat of categories) {
    const templates = TEMPLATES[cat.slug];
    if (!templates || templates.length === 0) continue;
    for (const t of templates) {
      const mrp = t.mrp;
      const discountBase = 5 + (idx * 7) % 55;
      const price = mrp - Math.round(mrp * discountBase / 100);
      const rating = 3.8 + ((idx * 5) % 12) / 10;
      const id = `p-${cat.slug}-${idx}`;
const productName = `${t.brand} ${t.name}`;
      const gallery = productGallery({ category: cat.slug, brand: t.brand, name: productName });
      const img = gallery[0];
      const tags = [cat.name, t.brand, t.name.split(' ')[0]];
      const imageUrl = buildImageUrl(cat.slug, t.brand, productName);

      everything.push({
        id,
        name: productName,
        brand: t.brand,
        category: cat.slug,
        subCategory: t.subCategory,
        description: t.desc,
        images: gallery,
        imageUrl,
        mrp,
        price,
        discount: getDiscountPercent(mrp, price),
        rating: Number(rating.toFixed(1)),
        reviewCount: 30 + (idx * 13) % 500,
        stock: (idx * 37) % 120,
        deliveryTime: (15 + (idx % 6) < 20 ? '15-20 min' : '30-40 min'),
        returnPolicy: '7-Day Replacement',
        warranty: idx % 3 === 0 ? '1 Year Warranty' : '6-Month Warranty',
        weight: t.qty,
        quantity: t.qty,
        specifications: Object.entries(t.spec).map(([label, value]) => ({ label, value })),
        highlights: t.highlights,
        colors: t.color,
        sizes: t.size,
        tags,
        isFeatured: idx % 4 === 0,
        isBestSeller: idx % 5 === 0,
        isNew: idx % 6 === 0,
        isTrending: idx % 4 === 1,
        isFlashSale: idx % 5 === 2,
        isTopRated: rating >= 4.5,
        isDailyEssential: cat.slug === 'grocery' || cat.slug === 'dairy',
        isPremium: mrp > 20000,
        fastDelivery: true,
        freeDelivery: price >= 499,
        ratingSummary: [5, 4, 3, 2, 1].map((star) => ({
          star,
          count: Math.round((star <= Math.round(rating) ? 50 : 10) + (idx % 20)),
        })),
        reviews: mkReviews(id, t.name, rating),
        frequentlyBoughtWith: [],
        relatedProducts: [],
        createdAt: Date.now() - (idx * 3600000 * 24),
      });
      idx++;
    }
  }

  // Wire up related / frequently-bought-together
  everything.forEach((p, i) => {
    p.frequentlyBoughtWith = [everything[(i + 1) % everything.length]?.id, everything[(i + 3) % everything.length]?.id].filter(Boolean);
    const sameCat = everything.filter((q) => q.category === p.category && q.id !== p.id).slice(0, 4);
    p.relatedProducts = sameCat.map((q) => q.id);
    p.images[0] = productImage({ category: p.category, brand: p.brand, name: p.name });
  });

  return everything;
}

export const products: Product[] = buildProducts();

export const getProductById = (id: string): Product | undefined =>
  products.find((p) => p.id === id);

export const getProductsByCategory = (slug: string): Product[] =>
  products.filter((p) => p.category === slug);

export const getProductsByBrand = (slug: string): Product[] =>
  products.filter((p) => p.brand.toLowerCase() === slug.toLowerCase());

export const getFeaturedProducts = (): Product[] => products.filter((p) => p.isFeatured).slice(0, 15);
export const getBestSellers = (): Product[] => products.filter((p) => p.isBestSeller).slice(0, 15);
export const getTrendingProducts = (): Product[] => products.filter((p) => p.isTrending).slice(0, 15);
// Products featured in the Flash Sale section (exact set).
// Kept to 10 so the responsive grid (up to 5 columns on desktop) stays full.
export const FLASH_SALE_FEATURED_PRODUCTS: string[] = [
  'Janzo Yoga Mat Premium',
  'MDH Spices Combo Pack',
  'OnePlus Nord 5G',
  'Lenovo Gaming Laptop',
'Reebok Running Shoes',
  'Amul Homogenized Milk 500ml',
  'Janzo Mechanical Keyboard',
  'Prestige Nonstick Cookware Set',
  'Titan Analog Gold Watch',
  'Nike Air Runner Sneakers',
];

export const getFlashSaleProducts = (): Product[] =>
  products
    .filter((p) => FLASH_SALE_FEATURED_PRODUCTS.includes(p.name))
    .slice(0, FLASH_SALE_FEATURED_PRODUCTS.length);
export const getNewArrivals = (): Product[] => products.filter((p) => p.isNew).slice(0, 15);
export const getTopRated = (): Product[] => products.filter((p) => p.isTopRated).slice(0, 15);
export const getDailyEssentials = (): Product[] => products.filter((p) => p.isDailyEssential).slice(0, 10);
export const getRecommended = (): Product[] => products.filter((p) => p.rating >= 4.3).slice(0, 15);
export const getPremiumProducts = (): Product[] => products.filter((p) => p.isPremium).slice(0, 8);

export const searchProducts = (query: string): Product[] => {
  const q = query.trim().toLowerCase();
  if (!q) return [];
  return products
    .filter((p) =>
      [p.name, p.brand, p.category, ...p.tags, p.subCategory || ''].join(' ').toLowerCase().includes(q)
    )
    .slice(0, 20);
};

export const RELATED_SLUGS = ['frequentlyBoughtWith', 'relatedProducts'] as const;

