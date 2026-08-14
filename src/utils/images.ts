// ============================================================================
// IMAGE SOURCE — ALL LOCAL, SELF-HOSTED
// ----------------------------------------------------------------------------
// Single source of truth for every image path in the JANZO e-commerce app.
// Returns ONLY local paths under `/Images/...` that map to the 447 hand-
// downloaded, normalized image files in `public/Images/`.
//
// NO external services are used (no Unsplash, no Google Photos, no dicebear).
// For the 4 phone products whose downloaded images do not exactly match the
// product model, we intentionally return '' so the UI falls back to the local
// placeholder until an exact image is provided (see IMAGE_MAPPING_REPORT.md).
// ============================================================================

export interface ImageSeedOptions {
  category: string;
  brand?: string;
  name?: string;
  size?: number;
}

export const PLACEHOLDER = '/placeholder.svg';
const P = (p: string) => `/Images/${p}`;

/** Shared profile/user avatar image used across all profile users. */
export const PROFILE_IMAGE = '/Images/Profile/All%20Profile.jpg';

/* -------------------------------------------------------------------------- */
/*  PRODUCT IMAGES — keyed by generated product name (`{brand} {name}`)       */
/*  Order = primary, secondary, additional (matches local files).             */
/*  The 4 phone products are intentionally omitted (pending) -> fallback.     */
/* -------------------------------------------------------------------------- */
const PRODUCT_IMAGES: Record<string, string[]> = {
  // === Mobiles & Accessories ===
  'Samsung 5G Smartphone': [
    P('products/samsung-smart-phones/samsung-s24-ultra.jpg'),
    P('products/samsung-smart-phones/samsung-s23-ultra.jpg'),
    P('products/samsung-smart-phones/samsung-s25-ultra.webp'),
    P('products/samsung-smart-phones/samsung-s26-ultra.webp'),
  ],
  'Apple Pro Max 15': [
    P('products/i-phone/i-phone-17-pro.jpg '),
    P('products/i-phone/i-phone-17.webp'),
    P('products/i-phone/i-phone-17-pro-max.webp'),
    P('products/i-phone/i-phone-17-air.webp'),
  ],
  'OnePlus Nord 5G': [
    P('products/Oneplus/oneplus-11.png'),
    P('products/Oneplus/oneplus-13-black.png'),
    P('products/Oneplus/oneplus-13t-front-and-back-1.png'),
    P('products/Oneplus/oneplus-nord-2.png'),
  ],
  'Xiaomi 108MP Camera Phone': [
    P('products/Xiaomi/xiaomi-12.jpg'),
    P('products/Xiaomi/xiaomi-14-ultra.jpg'),
    P('products/Xiaomi/xiaomi-15-front-and-back-2.png'),
    P('products/Xiaomi/Xioami.jpg'),
  ],
  'Realme 100W Fast Charger': [
    P('products/realme-100w-fast-charger/realme-100w-fast-charger-1.jpg'),
    P('products/realme-100w-fast-charger/realme-100w-fast-charger-2.jpg'),
    P('products/realme-100w-fast-charger/realme-100w-fast-charger-3.jpg'),
    P('products/realme-100w-fast-charger/realme-100w-fast-charger-4.jpg'),
  ],
  'Janzo Tempered Glass Guard': [
    P('products/janzo-tempered-glass/janzo-tempered-glass-1.webp'),
    P('products/janzo-tempered-glass/janzo-tempered-glass-2.webp'),
    P('products/janzo-tempered-glass/janzo-tempered-glass-3.webp'),
    P('products/janzo-tempered-glass/janzo-tempered-glass.webp'),
  ],
  'boAt Wireless Earbuds': [
    P('products/boat-wireless-earbuds/boat-wireless-earbuds-4.jpg '),
    P('products/boat-wireless-earbuds/boat-wireless-earbuds-2.webp'),
    P('products/boat-wireless-earbuds/boat-wireless-earbuds-3.webp'),
    P('products/boat-wireless-earbuds/boat-wireless-earbuds-1.web'),
  ],
  'Janzo Magnetic Power Bank 20K': [
    P('products/janzo-magnetic-power-bank/janzo-magnetic-power-bank-1.webp'),
    P('products/janzo-magnetic-power-bank/janzo-magnetic-power-bank2.webp'),
    P('products/janzo-magnetic-power-bank/janzo-magnetic-power-bank-3.jpeg'),
    P('products/janzo-magnetic-power-bank/janzo-magnetic-power-bank-4.jpg'),
  ],

  // === Computers & Laptops ===
  'Dell Ultrabook 14"': [
    P('products/dell-ultrabook/dell-ultrabook-1.jpg'),
    P('products/dell-ultrabook/dell-ultrabook-2.jpg'),
    P('products/dell-ultrabook/dell-ultrabook-3.webp'),
    P('products/dell-ultrabook/dell-ultrabook-4.webp'),
  ],
  'Lenovo Gaming Laptop': [
    P('products/lenovo-gaming-laptop/lenovo-gaming-laptop-1.jpg'),
    P('products/lenovo-gaming-laptop/lenovo-gaming-laptop-2.webp'),
    P('products/lenovo-gaming-laptop/lenovo-gaming-laptop-3.jpg'),
    P('products/lenovo-gaming-laptop/lenovo-gaming-laptop-4.webp'),
  ],
  'HP Performance Notebook': [
    P('products/hp-performance-notebook/hp-performance-notebook-1.webp'),
    P('products/hp-performance-notebook/hp-performance-notebook-2.webp'),
    P('products/hp-performance-notebook/hp-performance-notebook-3.webp'),
    P('products/hp-performance-notebook/hp-performance-notebook-4.webp'),
  ],
  'Janzo Mechanical Keyboard': [
    P('products/janzo-mechanical-keyboard/janzo-mechanical-keyboard.jpg'),
    P('products/janzo-mechanical-keyboard/janzo-mechanical-keyboard-2.jpg'),
    P('products/janzo-mechanical-keyboard/janzo-mechanical-keyboard-3.webp'),
    P('products/janzo-mechanical-keyboard/janzo-mechanical-keyboard-4.webp'),
  ],
  'Dell 27" 4K Monitor': [
    P('products/dell-27-4k-monitor/dell-27-4k-monitor.webp'),
    P('products/dell-27-4k-monitor/dell-27-4k-monitor-1.webp'),
    P('products/dell-27-4k-monitor/dell-27-4k-monitor-2.jpg'),
    P('products/dell-27-4k-monitor/dell-27-4k-monitor-4.webp'),
  ],
  'Janzo Wireless Mouse': [
    P('products/janzo-wireless-mouse/janzo-wireless-mouse-1.jpg'),
    P('products/janzo-wireless-mouse/janzo-wireless-mouse-2.webp'),
    P('products/janzo-wireless-mouse/janzo-wireless-mouse-3.jpg'),
    P('products/janzo-wireless-mouse/janzo-wireless-mouse-4.webp'),
  ],

  // === Fashion Men ===
  "Levi's Slim Fit Shirt": [
    P('products/levis-slim-fit-shirt/levis-slim-fit-shirt-1.jpg'),
    P('products/levis-slim-fit-shirt/levis-slim-fit-shirt-2.webp'),
    P('products/levis-slim-fit-shirt/levis-slim-fit-shirt-3.jpg'),
    P('products/levis-slim-fit-shirt/levis-slim-fit-shirt-4.jpg'),
  ],
  'Janzo Plain T-Shirt': [
    P('products/janzo-plain-t-shirt/janzo-plain-t-shirt-1.jpg'),
    P('products/janzo-plain-t-shirt/janzo-plain-t-shirt-2.webp'),
    P('products/janzo-plain-t-shirt/janzo-plain-t-shirt-3.jpg'),
    P('products/janzo-plain-t-shirt/janzo-plain-t-shirt-4.jpg'),
  ],
  "Levi's Slim Jeans": [
    P('products/levis-slim-jeans/levis-slim-jeans-1.webp'),
    P('products/levis-slim-jeans/levis-slim-jeans-2.webp'),
    P('products/levis-slim-jeans/levis-slim-jeans-3.jpg'),
    P('products/levis-slim-jeans/levis-slim-jeans-4.webp'),
  ],
  'Janzo Cotton Kurti': [
    P('products/janzo-cotton-kurti/janzo-cotton-kurti-1.jpg'),
    P('products/janzo-cotton-kurti/janzo-cotton-kurti-2.webp'),
    P('products/janzo-cotton-kurti/janzo-cotton-kurti-3.webp'),
    P('products/janzo-cotton-kurti/janzo-cotton-kurti-4.webp'),
  ],
  'Janzo Classic Blazer': [
    P('products/janzo-classic-blazer/janzo-classic-blazer-1.avif'),
    P('products/janzo-classic-blazer/janzo-classic-blazer-2.jpg'),
    P('products/janzo-classic-blazer/janzo-classic-blazer-3.gif'),
    P('products/janzo-classic-blazer/janzo-classic-blazer-4.webp'),
  ],

  // === Fashion Women ===
  'Janzo Floral Kurta Set': [
    P('products/janzo-floral-kurta-set/janzo-floral-kurta-set-1.webp'),
    P('products/janzo-floral-kurta-set/janzo-floral-kurta-set-2.webp'),
    P('products/janzo-floral-kurta-set/janzo-floral-kurta-set-3.webp'),
    P('products/janzo-floral-kurta-set/janzo-floral-kurta-set-4.webp'),
  ],
  'Janzo Printed Maxi Dress': [
    P('products/janzo-printed-maxi-dress/janzo-printed-maxi-dress-1.webp'),
    P('products/janzo-printed-maxi-dress/janzo-printed-maxi-dress-2.webp'),
    P('products/janzo-printed-maxi-dress/janzo-printed-maxi-dress-3.webp'),
    P('products/janzo-printed-maxi-dress/janzo-printed-maxi-dress-4.webp'),
  ],
  'Janzo Saree Elegance': [
    P('products/janzo-saree-elegance/janzo-saree-elegance-1.webp'),
    P('products/janzo-saree-elegance/janzo-saree-elegance-2.webp'),
    P('products/janzo-saree-elegance/janzo-saree-elegance-3.webp'),
    P('products/janzo-saree-elegance/janzo-saree-elegance-4.webp'),
  ],
  "Levi's Casual Top": [
    P('products/levis-casual-top/levis-casual-top-1.jpeg'),
    P('products/levis-casual-top/levis-casual-top-2.jpg'),
    P('products/levis-casual-top/levis-casual-top-3.jpg'),
    P('products/levis-casual-top/levis-casual-top-4.jpg'),
  ],

  // === Shoes & Footwear ===
  'Nike Air Runner Sneakers': [
    P('products/nike-air-runner-sneakers/nike-air-runner-sneakers-1.jpg'),
    P('products/nike-air-runner-sneakers/nike-air-runner-sneakers-2.webp'),
    P('products/nike-air-runner-sneakers/nike-air-runner-sneakers-3.webp'),
    P('products/nike-air-runner-sneakers/nike-air-runner-sneakers-4.jpg'),
  ],
  'Adidas Classic Sneakers': [
    P('products/adidas-classic-sneakers/adidas-classic-sneakers-1.jpg'),
    P('products/adidas-classic-sneakers/adidas-classic-sneakers-2.webp'),
    P('products/adidas-classic-sneakers/adidas-classic-sneakers-3.webp'),
    P('products/adidas-classic-sneakers/adidas-classic-sneakers-4.webp'),
  ],
  'Puma Sport Trainers': [
    P('products/puma-sport-trainer/puma-sport-trainer-1.jpg'),
    P('products/puma-sport-trainer/puma-sport-trainer-2.webp'),
    P('products/puma-sport-trainer/puma-sport-3.webp'),
    P('products/puma-sport-trainer/puma-sport-trainer-4.webp'),
  ],
  'Janzo Casual Loafers': [
    P('products/janzo-casual-loafers/janzo-casual-loafers-1.jpg'),
    P('products/janzo-casual-loafers/janzo-casual-loafers-2.jpg'),
    P('products/janzo-casual-loafers/janzo-casual-loafers-3.jpg'),
    P('products/janzo-casual-loafers/janzo-casual-loafers-4.jpg'),
  ],
  'Reebok Running Shoes': [
    P('products/reebok-running-shoes/reebok-running-shoes-1.jpg'),
    P('products/reebok-running-shoes/reebok-running-shoes-2.jpg'),
    P('products/reebok-running-shoes/reebok-running-shoes-3.webp'),
    P('products/reebok-running-shoes/reebok-running-shoes-4.webp'),
  ],

  // === Beauty & Personal Care ===
  'Himalaya Shampoo 650ml': [
    P('products/himalaya-shampoo-650m/himalaya-shampoo-650ml-1.webp'),
    P('products/himalaya-shampoo-650m/himalaya-shampoo-650ml-2.webp'),
    P('products/himalaya-shampoo-650m/himalaya-shampoo-650ml-3.webp'),
    P('products/himalaya-shampoo-650m/himalaya-shampoo-650ml-4.webp'),
  ],
  'Nivea Body Lotion 400ml': [
    P('products/nivea-body-lotion-400ml/nivea-body-lotion-400ml-1.jpg'),
    P('products/nivea-body-lotion-400ml/nivea-body-lotion-400ml-2.webp'),
    P('products/nivea-body-lotion-400ml/nivea-body-lotion-400ml-3.webp'),
    P('products/nivea-body-lotion-400ml/nivea-body-lotion-400ml-4.webp'),
  ],
  'Janzo Electric Trimmer': [
    P('products/janzo-electric-trimmer/janzo-electric-trimmer-1.webp'),
    P('products/janzo-electric-trimmer/janzo-electric-trimmer-2.jpg'),
    P('products/janzo-electric-trimmer/janzo-electric-trimmer-3.webp'),
    P('products/janzo-electric-trimmer/janzo-electric-trimmer-4.webp'),
  ],
  'Nivea Deodorant Spray': [
    P('products/nivea-deodorant-spray/nivea-deodorant-spray-1.webp'),
    P('products/nivea-deodorant-spray/nivea-deodorant-spray-2.webp'),
    P('products/nivea-deodorant-spray/nivea-deodorant-spray-3.webp'),
    P('products/nivea-deodorant-spray/nivea-deodorant-spray-4.webp'),
  ],
  "Janzo Men's Gift Set": [
    P('products/janzo-mens-gift-set/janzo-mens-gift-set-1.jpg'),
    P('products/janzo-mens-gift-set/janzo-mens-gift-set-2.jpg'),
    P('products/janzo-mens-gift-set/janzo-mens-gift-set-3.webp'),
    P('products/janzo-mens-gift-set/janzo-mens-gift-set-4.jpg'),
  ],

  // === Health & Wellness ===
  'Himalaya Protein Powder 1kg': [
    P('products/himalaya-protein-powder-1kg/himalaya-protein-powder-1kg-1.webp'),
    P('products/himalaya-protein-powder-1kg/himalaya-protein-powder-1kg-2.webp'),
    P('products/himalaya-protein-powder-1kg/himalaya-protein-powder-1kg-3.webp'),
    P('products/himalaya-protein-powder-1kg/himalaya-protein-powder-1kg-4.webp'),
  ],
  'Himalaya Premium Multivitamin': [
    P('products/himalaya-premium-multivitamin/himalaya-premium-multivitamin-1.jpg'),
    P('products/himalaya-premium-multivitamin/himalaya-premium-multivitamin-2.webp'),
    P('products/himalaya-premium-multivitamin/himalaya-premium-multivitamin-3.webp'),
    P('products/himalaya-premium-multivitamin/himalaya-premium-multivitamin-4.webp'),
  ],
  'Janzo Yoga Mat Premium': [
    P('products/janzo-yoga-mat-premium/janzo-yoga-mat-premium-1.avif'),
    P('products/janzo-yoga-mat-premium/janzo-yoga-mat-premium-2.jpg'),
    P('products/janzo-yoga-mat-premium/janzo-yoga-mat-premium-3.jpg'),
    P('products/janzo-yoga-mat-premium/janzo-yoga-mat-premium-4.webp'),
  ],
  'Janzo Digital Weight Scale': [
    P('products/janzo-digital-weight-scale/janzo-digital-weight-scale-1.webp'),
    P('products/janzo-digital-weight-scale/janzo-digital-weight-scale-2.webp'),
    P('products/janzo-digital-weight-scale/janzo-digital-weight-scale-3.jpg'),
    P('products/janzo-digital-weight-scale/janzo-digital-weight-scale-4.webp'),
  ],

  // === Grocery ===
  'Nestle Basmati Rice 5kg': [
    P('products/nestle-basmati-rice-5kg/nestle-basmati-rice-5kg-1.jpg'),
    P('products/nestle-basmati-rice-5kg/nestle-basmati-rice-5kg-2.webp'),
    P('products/nestle-basmati-rice-5kg/nestle-basmati-rice-5kg-3.webp'),
    P('products/nestle-basmati-rice-5kg/nestle-basmati-rice-5kg-4.webp'),
  ],
  'Aashirvaad DIY Wheat Flour': [
    P('products/aashirvaad-diy-wheat-flour/aashirvaad-diy-wheat-flour-1.jpg'),
    P('products/aashirvaad-diy-wheat-flour/aashirvaad-diy-wheat-flour-2.jpg'),
    P('products/aashirvaad-diy-wheat-flour/aashirvaad-diy-wheat-flour-3.webp'),
    P('products/aashirvaad-diy-wheat-flour/aashirvaad-diy-wheat-flour-4.png'),
  ],
  'Fortune Sunflower Oil 1L': [
    P('products/fortune-sunflower-oil-1L/fortune-sunflower-oil-1l-1.jpg'),
    P('products/fortune-sunflower-oil-1L/fortune-sunflower-oil-1l-2.webp'),
    P('products/fortune-sunflower-oil-1L/fortune-sunflower-oil-1l-3.webp'),
    P('products/fortune-sunflower-oil-1L/fortune-sunflower-oil-1l-4.webp'),
  ],
  'MDH Spices Combo Pack': [
    P('products/mdh-spices-combo-pack/mdh-spices-combo-pack-1.jpg'),
    P('products/mdh-spices-combo-pack/mdh-spices-combo-pack-2.jpg'),
    P('products/mdh-spices-combo-pack/mdh-spices-combo-pack-3.jpg'),
    P('products/mdh-spices-combo-pack/mdh-spices-combo-pack-4.webp'),
  ],
  'Janzo Sugar Free - 600 Tablets': [
    P('products/janzo-sugar-free-600-tablets-1/janzo-sugar-free-600-tablets-1.webp'),
    P('products/janzo-sugar-free-600-tablets-1/janzo-sugar-free-600-tablets-2.jpg'),
    P('products/janzo-sugar-free-600-tablets-1/janzo-sugar-free-600-tablets-3.webp'),
    P('products/janzo-sugar-free-600-tablets-1/janzo-sugar-free-600-tablets-4.webp'),
  ],
  'Amul Farm Fresh Milk 1L': [
    P('products/amul-farm-fresh-milk/amul-farm-fresh-milk-1l-1.jpg'),
    P('products/amul-farm-fresh-milk/amul-farm-fresh-milk-1l-2.webp'),
    P('products/amul-farm-fresh-milk/amul-farm-fresh-milk-1l-3.webp'),
    P('products/amul-farm-fresh-milk/amul-farm-fresh-milk-1l-4.webp'),
  ],

  // === Fresh Fruits ===
  'Fresh Harv Red Apples 1kg': [
    P('products/fresh-harv-red-apples-1kg/fresh-harv-red-apples-1kg-1.Png'),
    P('products/fresh-harv-red-apples-1kg/fresh-harv-red-apples-1kg-2.webp'),
    P('products/fresh-harv-red-apples-1kg/fresh-harv-red-apples-1kg-3.webp'),
    P('products/fresh-harv-red-apples-1kg/fresh-harv-red-apples-1kg-4.jpg'),
  ],
  'Fresh Harv Banana Robusta 6pcs': [
    P('products/fresh-harv-banana-robusta-6pcs/fresh-harv-banana-robusta-6pcs-1.jpg'),
    P('products/fresh-harv-banana-robusta-6pcs/fresh-harv-banana-robusta-6pcs-2.webp'),
    P('products/fresh-harv-banana-robusta-6pcs/fresh-harv-banana-robusta-6pcs-3.jpg'),
    P('products/fresh-harv-banana-robusta-6pcs/fresh-harv-banana-robusta-6pcs-4.jpg'),
  ],
  'Farm Fresh Sweet Mango 1kg': [
    P('products/farm-fresh-sweet-mango-1kg/farm-fresh-sweet-mango-1kg-1.jpg'),
    P('products/farm-fresh-sweet-mango-1kg/farm-fresh-sweet-mango-1kg-2.webp'),
    P('products/farm-fresh-sweet-mango-1kg/farm-fresh-sweet-mango-1kg-4.jpg'),
    P('products/farm-fresh-sweet-mango-1kg/farm-fresh-sweet-mango-1kg-13.jpg'),
  ],
  'Fresh Harv Mixed Berries 200g': [
    P('products/fresh-harv-mixed-berries-200g/fresh-harv-mixed-berries-200g-1.jpg'),
    P('products/fresh-harv-mixed-berries-200g/fresh-harv-mixed-berries-200g-2.webp'),
    P('products/fresh-harv-mixed-berries-200g/fresh-harv-mixed-berries-200g-3.webp'),
    P('products/fresh-harv-mixed-berries-200g/fresh-harv-mixed-berries-200g-4.webp'),
  ],

  // === Dairy ===
  'Amul Homogenized Milk 500ml': [
    P('products/amul-homogenized-milk-500ml/amul-homogenized-milk-500ml-1.webp'),
    P('products/amul-homogenized-milk-500ml/amul-homogenized-milk-500ml-2.jpg'),
    P('products/amul-homogenized-milk-500ml/amul-homogenized-milk-500ml-3.png'),
    P('products/amul-homogenized-milk-500ml/amul-homogenized-milk-500ml-4.png'),
  ],
  'Amul Curd Fresh 400g': [
    P('products/amul-curd-fresh-400g/amul-curd-fresh-400g-1.webp'),
    P('products/amul-curd-fresh-400g/amul-curd-fresh-400g-2.webp'),
    P('products/amul-curd-fresh-400g/amul-curd-fresh-400g-3.webp'),
    P('products/amul-curd-fresh-400g/amul-curd-fresh-400g-4.webp'),
  ],
  'Amul Italian Cheese 200g': [
    P('products/amul-italian-cheese-200g/amul-italian-cheese-200g-1.webp'),
    P('products/amul-italian-cheese-200g/amul-italian-cheese-200g-2.webp'),
    P('products/amul-italian-cheese-200g/amul-italian-cheese-200g-3.webp'),
    P('products/amul-italian-cheese-200g/amul-italian-cheese-200g-4.jpg'),
  ],
  'Amul Salted Butter 500g': [
    P('products/amul-salted-butter-500g/amul-salted-butter-500g-1.webp'),
    P('products/amul-salted-butter-500g/amul-salted-butter-500g-2.webp'),
    P('products/amul-salted-butter-500g/amul-salted-butter-500g-3.jpg'),
    P('products/amul-salted-butter-500g/amul-salted-butter-500g-4.webp'),
  ],

  // === Home & Kitchen ===
  'Prestige Nonstick Cookware Set': [
    P('products/prestige-nonstick-cookware-set/prestige-nonstick-cookware-set-1.jpg'),
    P('products/prestige-nonstick-cookware-set/prestige-nonstick-cookware-set-2.webp'),
    P('products/prestige-nonstick-cookware-set/prestige-nonstick-cookware-set-3.webp'),
    P('products/prestige-nonstick-cookware-set/prestige-nonstick-cookware-set-4.webp'),
  ],
  'Janzo Stainless Steel Bottle': [
    P('products/janzo-stainless-steel-bottle/janzo-stainless-steel-bottle-1.webp'),
    P('products/janzo-stainless-steel-bottle/janzo-stainless-steel-bottle-2.webp'),
    P('products/janzo-stainless-steel-bottle/janzo-stainless-steel-bottle-3.jpg'),
    P('products/janzo-stainless-steel-bottle/janzo-stainless-steel-bottle-4.jpg'),
  ],
  'Prestige Electric Kettle': [
    P('products/prestige-electric-kettle/prestige-electric-kettle-1.avif'),
    P('products/prestige-electric-kettle/prestige-electric-kettle-2.webp'),
    P('products/prestige-electric-kettle/prestige-electric-kettle-3.webp'),
    P('products/prestige-electric-kettle/prestige-electric-kettle-4.webp'),
  ],
  'Prestige Mixer Grinder 750W': [
    P('products/prestige-mixer-grinder-750w/prestige-mixer-grinder-750w-1.webp'),
    P('products/prestige-mixer-grinder-750w/prestige-mixer-grinder-750w-2.webp'),
    P('products/prestige-mixer-grinder-750w/prestige-mixer-grinder-750w-3.webp'),
    P('products/prestige-mixer-grinder-750w/prestige-mixer-grinder-750w-4.webp'),
  ],

  // === Fashion Kids ===
  'Janzo Kids Outfit Set': [
    P('products/janzo-kids-outfit-set/janzo-kids-outfit-set-1.webp'),
    P('products/janzo-kids-outfit-set/janzo-kids-outfit-set-2.webp'),
    P('products/janzo-kids-outfit-set/janzo-kids-outfit-set-3.jpg'),
    P('products/janzo-kids-outfit-set/janzo-kids-outfit-set-4.jpg'),
  ],
  'Janzo Infant Bodysuit 3pc': [
    P('products/janzo-infant-bodysuit-3pc/janzo-infant-bodysuit-3pc-1.webp'),
    P('products/janzo-infant-bodysuit-3pc/janzo-infant-bodysuit-3pc-2.webp'),
    P('products/janzo-infant-bodysuit-3pc/janzo-infant-bodysuit-3pc-3.webp'),
    P('products/janzo-infant-bodysuit-3pc/janzo-infant-bodysuit-3pc-4.png'),
  ],

  // === Smart Home ===
  'boAt Smart Speaker': [
    P('products/boat-smart-speaker/boat-smart-speaker-1.webp'),
    P('products/boat-smart-speaker/boat-smart-speaker-2.avif'),
    P('products/boat-smart-speaker/boat-smart-speaker-3.webp'),
    P('products/boat-smart-speaker/oat-smart-speaker-4.jpg'),
  ],
  'Janzo WiFi Smart Plug': [
    P('products/janzo-wifi-smart-plug/janzo-wifi-smart-plug-1.webp'),
    P('products/janzo-wifi-smart-plug/janzo-wifi-smart-plug-2.webp'),
    P('products/janzo-wifi-smart-plug/janzo-wifi-smart-plug-3.jpg'),
    P('products/janzo-wifi-smart-plug/janzo-wifi-smart-plug-4.webp'),
  ],

  // === Watches ===
  'Titan Analog Gold Watch': [
    P('products/titan-analog-gold-watch/titan-analog-gold-watch-1.webp'),
    P('products/titan-analog-gold-watch/titan-analog-gold-watch-2.webp'),
    P('products/titan-analog-gold-watch/titan-analog-gold-watch-3.webp'),
    P('products/titan-analog-gold-watch/titan-analog-gold-watch-4.webp'),
  ],
  'Casio Sports Chronograph': [
    P('products/casio-sports-chronograph/casio-sports-chronograph-1.jpg'),
    P('products/casio-sports-chronograph/casio-sports-chronograph-2.jpg'),
    P('products/casio-sports-chronograph/casio-sports-chronograph-3.jpg'),
    P('products/casio-sports-chronograph/casio-sports-chronograph-4.webp'),
  ],
  'boAt Smart Watch Series 6': [
    P('products/boat-smart-watch-series/boat-smart-watch-series-1.webp'),
    P('products/boat-smart-watch-series/boat-smart-watch-series-2.webp'),
    P('products/boat-smart-watch-series/boat-smart-watch-series-3.png'),
    P('products/boat-smart-watch-series/boat-smart-watch-series-4.png'),
  ],

  // === Sports & Fitness ===
  'Janzo Adjustable Dumbbell': [
    P('products/janzo-adjustable-dumbbell/janzo-adjustable-dumbbell-1.jpg'),
    P('products/janzo-adjustable-dumbbell/janzo-adjustable-dumbbell-2.jpg'),
    P('products/janzo-adjustable-dumbbell/janzo-adjustable-dumbbell-3.webp'),
    P('products/janzo-adjustable-dumbbell/janzo-adjustable-dumbbell-4.webp'),
  ],
  'Janzo Kettlebell 12kg': [
    P('products/janzo-kettlebell-12kg/janzo-kettlebell-12kg-1.webp'),
    P('products/janzo-kettlebell-12kg/janzo-kettlebell-12kg-2.jpg'),
    P('products/janzo-kettlebell-12kg/janzo-kettlebell-12kg-3.png'),
    P('products/janzo-kettlebell-12kg/janzo-kettlebell-12kg-4.webp'),
  ],
  'Janzo Resistance Bands Set': [
    P('products/janzo-resistance-bands-set/janzo-resistance-bands-set-1.webp'),
    P('products/janzo-resistance-bands-set/janzo-resistance-bands-set-2.jpg'),
    P('products/janzo-resistance-bands-set/janzo-resistance-bands-set-3.jpg'),
    P('products/janzo-resistance-bands-set/janzo-resistance-bands-set-4.webp'),
  ],
  'Janzo Cricket Bat English': [
    P('products/janzo-cricket-bat-english/janzo-cricket-bat-english-1.webp'),
    P('products/janzo-cricket-bat-english/janzo-cricket-bat-english-2.webp'),
    P('products/janzo-cricket-bat-english/janzo-cricket-bat-english-3.webp'),
    P('products/janzo-cricket-bat-english/janzo-cricket-bat-english-4.jpeg'),
  ],

  // === Toys & Games ===
  'Janzo Buildable Blocks 500pc': [
    P('products/janzo-buildable-blocks-500pc/janzo-buildable-blocks-500pc-1.webp'),
    P('products/janzo-buildable-blocks-500pc/janzo-buildable-blocks-500pc-2.webp'),
    P('products/janzo-buildable-blocks-500pc/janzo-buildable-blocks-500pc-3.jpg'),
    P('products/janzo-buildable-blocks-500pc/janzo-buildable-blocks-500pc-4.jpg'),
  ],
  'Janzo Remote Control Car': [
    P('products/janzo-remote-control-car/janzo-remote-control-car-1.jpg'),
    P('products/janzo-remote-control-car/janzo-remote-control-car-2.webp'),
    P('products/janzo-remote-control-car/janzo-remote-control-car-3.jpg'),
    P('products/janzo-remote-control-car/janzo-remote-control-car-4.webp'),
  ],
  'Janzo Family Board Game': [
    P('products/janzo-family-board-game/janzo-family-board-game-1.webp'),
    P('products/janzo-family-board-game/janzo-family-board-game-2.webp'),
    P('products/janzo-family-board-game/janzo-family-board-game-3.jpg'),
    P('products/janzo-family-board-game/janzo-family-board-game-4.webp'),
  ],

  // === Books ===
  'Penguin Bestseller Fiction': [
    P('products/penguin-bestseller-fiction/penguin-bestseller-fiction-1.webp'),
    P('products/penguin-bestseller-fiction/penguin-bestseller-fiction-2.webp'),
    P('products/penguin-bestseller-fiction/penguin-bestseller-fiction-3.jpg'),
    P('products/penguin-bestseller-fiction/penguin-bestseller-fiction-4.webp'),
  ],
  'Harper Self-Help Guide': [
    P('products/harper-self-help-guide/harper-self-help-guide-1.jpg'),
    P('products/harper-self-help-guide/harper-self-help-guide-2.webp'),
    P('products/harper-self-help-guide/harper-self-help-guide-3.webp'),
    P('products/harper-self-help-guide/harper-self-help-guide-4.webp'),
  ],
  'Janzo Espresso Book Machine Kit': [
    P('products/janzo-espresso-book-machine-kit/janzo-espresso-book-machine-kit-1.jpg'),
    P('products/janzo-espresso-book-machine-kit/janzo-espresso-book-machine-kit-2.jpg'),
    P('products/janzo-espresso-book-machine-kit/janzo-espresso-book-machine-kit-3.jpg'),
    P('products/janzo-espresso-book-machine-kit/janzo-espresso-book-machine-kit-4.jpg'),
  ],
  "Scholastic Children's Story Pack": [
    P('products/scholastic-childrens-story-pack/scholastic-childrens-story-pack-1.jpg'),
    P('products/scholastic-childrens-story-pack/scholastic-childrens-story-pack-2.webp'),
    P('products/scholastic-childrens-story-pack/scholastic-childrens-story-pack-3.webp'),
    P('products/scholastic-childrens-story-pack/scholastic-childrens-story-pack-4.webp'),
  ],

  // === Pet Supplies ===
  'Pedigree Dog Food 4kg': [
    P('products/pedigree-dog-food-4kg/pedigree-dog-food-4kg-1.webp'),
    P('products/pedigree-dog-food-4kg/pedigree-dog-food-4kg-2.webp'),
    P('products/pedigree-dog-food-4kg/pedigree-dog-food-4kg-3.webp'),
    P('products/pedigree-dog-food-4kg/pedigree-dog-food-4kg-4.webp'),
  ],
  'Whiskas Cat Food 2kg': [
    P('products/whiskas-cat-food-2kg/whiskas-cat-food-2kg-1.webp'),
    P('products/whiskas-cat-food-2kg/whiskas-cat-food-2kg-2.webp'),
    P('products/whiskas-cat-food-2kg/whiskas-cat-food-2kg-3.jpg'),
    P('products/whiskas-cat-food-2kg/whiskas-cat-food-2kg-4.webp'),
  ],
  'Janzo Pet Grooming Kit': [
    P('products/janzo-pet-grooming-kit/janzo-pet-grooming-kit-1.avif'),
    P('products/janzo-pet-grooming-kit/janzo-pet-grooming-kit-2.webp'),
    P('products/janzo-pet-grooming-kit/janzo-pet-grooming-kit-3.webp'),
    P('products/janzo-pet-grooming-kit/janzo-pet-grooming-kit-4.jpg'),
  ],

  // === Musical Instruments ===
  'Janzo Acoustic Guitar': [
    P('products/janzo-acoustic-guitar/janzo-acoustic-guitar-1.webp'),
    P('products/janzo-acoustic-guitar/janzo-acoustic-guitar-2.webp'),
    P('products/janzo-acoustic-guitar/janzo-acoustic-guitar-3.webp'),
    P('products/janzo-acoustic-guitar/janzo-acoustic-guitar-1janzo-acoustic-guitar-4.webp'),
  ],
  'Casio Digital Keyboard 61 key': [
    P('products/casio-digital-keyboard-61-key/casio-digital-keyboard-61-key-1.jpg'),
    P('products/casio-digital-keyboard-61-key/casio-digital-keyboard-61-key-2.jpg'),
    P('products/casio-digital-keyboard-61-key/casio-digital-keyboard-61-key-3.webp'),
    P('products/casio-digital-keyboard-61-key/casio-digital-keyboard-61-key-4.webp'),
  ],

  // === Gaming ===
  'boAt Gaming Headset': [
    P('products/boat-gaming-headset/boat-gaming-headset-1.webp'),
    P('products/boat-gaming-headset/boat-gaming-headset-2.avif'),
    P('products/boat-gaming-headset/boat-gaming-headset-3.webp'),
    P('products/boat-gaming-headset/boat-gaming-headset-4.jpg'),
  ],
  'Sony Wireless Controller': [
    P('products/sony-wireless-controller/sony-wireless-controller-1.jpg'),
    P('products/sony-wireless-controller/sony-wireless-controller-2.webp'),
    P('products/sony-wireless-controller/sony-wireless-controller-3.webp'),
    P('products/sony-wireless-controller/sony-wireless-controller-4.webp'),
  ],

  // === Home Decor ===
  'Janzo Canvas Wall Art': [
    P('products/janzo-canvas-wall-art/janzo-canvas-wall-art-1.jpg'),
    P('products/janzo-canvas-wall-art/janzo-canvas-wall-art-2.webp'),
    P('products/janzo-canvas-wall-art/janzo-canvas-wall-art-3.webp'),
    P('products/janzo-canvas-wall-art/janzo-canvas-wall-art-4.webp'),
  ],
  'Janzo Decorative Cushion': [
    P('products/janzo-decorative-cushion/janzo-decorative-cushion-1.png'),
    P('products/janzo-decorative-cushion/janzo-decorative-cushion-2.png'),
    P('products/janzo-decorative-cushion/janzo-decorative-cushion-3.webp'),
    P('products/janzo-decorative-cushion/janzo-decorative-cushion-4.webp'),
  ],
  'Janzo Table Lamp': [
    P('products/janzo-table-lamp/janzo-table-lamp-1.jpg'),
    P('products/janzo-table-lamp/janzo-table-lamp-2.webp'),
    P('products/janzo-table-lamp/janzo-table-lamp-3.jpg'),
    P('products/janzo-table-lamp/janzo-table-lamp-4.jpg'),
  ],
};

/* -------------------------------------------------------------------------- */
/*  NON-PRODUCT IMAGES — exact filename maps (mixed extensions preserved)      */
/* -------------------------------------------------------------------------- */

// Category image / banner. Keyed by category slug -> exact file (no ext guess).
// Only 21 dedicated category assets exist locally, and there are 40 categories.
// To avoid every unmatched category falling back to the SAME generic image,
// each category is explicitly mapped to its most thematically appropriate
// available asset (reusing the closest sibling category where needed).
export const CATEGORY_IMAGE_FILE: Record<string, string> = {
  electronics: 'category-mobiles-accessories.webp',
  'mobiles-accessories': 'category-mobiles-accessories.webp',
  'computers-laptops': 'category-computers-laptops.jpg',
  'fashion-men': 'category-fashion-men.jpg',
  'fashion-women': 'category-fashion-women.webp',
  'fashion-kids': 'category-fashion-kids.jpg',
  'shoes-footwear': 'category-shoes-footwear.jpg',
  'beauty-personal-care': 'category-beauty-personal-care.png',
  'health-wellness': 'category-health-wellness.png',
  skincare: 'category-beauty-personal-care.png',
  haircare: 'category-beauty-personal-care.png',
  makeup: 'category-beauty-personal-care.png',
  fragrances: 'category-beauty-personal-care.png',
  grocery: 'category-grocery.png',
  'fresh-fruits': 'category-fresh-fruits.webp',
  'fresh-vegetables': 'category-grocery.png',
  dairy: 'category-dairy.avif',
  snacks: 'category-grocery.png',
  beverages: 'category-grocery.png',
  'home-kitchen': 'category-home-kitchen.webp',
  furniture: 'category-home-decor.jpg',
  'home-decor': 'category-home-decor.jpg',
  lighting: 'category-home-decor.jpg',
  'sports-fitness': 'category-sports-fitness.jpg',
  'toys-games': 'category-toys-games.png',
  'baby-products': 'category-fashion-kids.jpg',
  books: 'category-books.webp',
  jewelry: 'category-fashion-women.webp',
  watches: 'category-watches.jpg',
  bags: 'category-shoes-footwear.jpg',
  gaming: 'category-gaming.webp',
  'smart-home': 'category-smart-home.jpg',
  automotive: 'category-smart-home.jpg',
  'pet-supplies': 'category-pet-supplies.png',
  gardening: 'category-fresh-fruits.webp',
  'gift-store': 'category-home-decor.jpg',
  travel: 'category-mobiles-accessories.webp',
  'travel-essentials': 'category-mobiles-accessories.webp',
  'musical-instruments': 'category-musical-instruments.webp',
  'festival-specials': 'category-home-decor.jpg',
  // Extra keys used by some categories (fallback to a general image)
  default: 'category-home-decor.jpg',
};

export const CATEGORY_BANNER_FILE: Record<string, string> = {
  electronics: 'category-banner-mobiles-accessories.webp',
  'mobiles-accessories': 'category-banner-mobiles-accessories.webp',
  'computers-laptops': 'category-banner-computers-laptops.avif',
  'fashion-men': 'category-banner-fashion-men.avif',
  'fashion-women': 'category-banner-fashion-women.jpg',
  'fashion-kids': 'category-banner-fashion-kids.jpg',
  'shoes-footwear': 'category-banner-shoes-footwear.jpg',
  'beauty-personal-care': 'category-banner-beauty-personal-care.avif',
  'health-wellness': 'category-banner-health-wellness.jpg',
  skincare: 'category-banner-beauty-personal-care.avif',
  haircare: 'category-banner-beauty-personal-care.avif',
  makeup: 'category-banner-beauty-personal-care.avif',
  fragrances: 'category-banner-beauty-personal-care.avif',
  grocery: 'category-banner-grocery.avif',
  'fresh-fruits': 'category-banner-fresh-fruits.jpg',
  'fresh-vegetables': 'category-banner-grocery.avif',
  dairy: 'category-banner-dairy.jpg',
  snacks: 'category-banner-grocery.avif',
  beverages: 'category-banner-grocery.avif',
  'home-kitchen': 'category-banner-home-kitchen.webp',
  furniture: 'category-banner-home-decor.avif',
  'home-decor': 'category-banner-home-decor.avif',
  lighting: 'category-banner-home-decor.avif',
  'sports-fitness': 'category-banner-sports-fitness.jpg',
  'toys-games': 'category-banner-toys-games.jpg',
  'baby-products': 'category-banner-fashion-kids.jpg',
  books: 'category-banner-books.avif',
  jewelry: 'category-banner-fashion-women.jpg',
  watches: 'category-banner-watches.jpg',
  bags: 'category-banner-shoes-footwear.jpg',
  gaming: 'category-banner-gaming.jpg',
  'smart-home': 'category-banner-smart-home.avif',
  automotive: 'category-banner-smart-home.avif',
  'pet-supplies': 'category-banner-pet-supplies.jpg',
  gardening: 'category-banner-fresh-fruits.jpg',
  'gift-store': 'category-banner-home-decor.avif',
  travel: 'category-banner-mobiles-accessories.webp',
  'travel-essentials': 'category-banner-mobiles-accessories.webp',
  'musical-instruments': 'category-banner-musical-instruments.webp',
  'festival-specials': 'category-banner-home-decor.avif',
  default: 'category-banner-home-decor.avif',
};

// Brand logo. Keyed by brand slug -> file.
export const BRAND_LOGO_FILE: Record<string, string> = {
  apple: 'brand-apple.jpg',
  samsung: 'brand-samsung.png',
  sony: 'brand-sony.webp',
  nike: 'brand-nike.webp',
  adidas: 'brand-adidas.webp',
  puma: 'brand-puma.webp',
  'puma-sport': 'brand-puma-sport.jpg',
  dell: 'brand-dell.webp',
  hp: 'brand-hp.webp',
  lenovo: 'brand-lenovo.png',
  oneplus: 'brand-oneplus.jpg',
  xiaomi: 'brand-xiaomi.jpg',
  realme: 'brand-realme.webp',
  levis: 'brand-levis.png',
  titan: 'brand-titan.webp',
  dyson: 'brand-dyson.png',
  boat: 'brand-boat.png',
  jbl: 'brand-jbl.jpg',
  lakme: 'brand-lakme.webp',
  himalaya: 'brand-himalaya.webp',
  amul: 'brand-amul.webp',
  nestle: 'brand-nestle.png',
  fastrack: 'brand-fastrack.webp',
  casio: 'brand-casio.webp',
  janzo: 'brand-janzo.jpg',
  nivea: 'brand-nivea.png',
  prestige: 'brand-prestige.png',
  reebok: 'brand-reebo.png',
  default: 'brand-janzo.jpg',
};

// Testimonial avatars. Keyed by first-name key -> file.
export const AVATAR_FILE: Record<string, string> = {
  priya: 'avatar-priya.webp',
  aravind: 'avatar-aravind.webp',
  meena: 'avatar-meena.jpg',
  vikram: 'avatar-vikram.jpg',
  divya: 'avatar-divya.jpg',
  rahul: 'avatar-rahul.jpg',
  default: 'avatar-priya.webp',
};

// Hero banners.
export const HERO_BANNER_FILE: Record<string, string> = {
  electronics: 'hero-electronics.jpg',
  grocery: 'hero-grocery.jpg',
  fashion: 'hero-fashion.jpg',
  home: 'hero-home.jpg',
  reward: 'hero-reward.jpg',
  brands: 'hero-brands.jpg',
  default: 'hero-electronics.jpg',
};

// Offer banners.
export const OFFER_BANNER_FILE: Record<string, string> = {
  gift: 'offer-gift.jpg',
  grocery: 'offer-grocery.jpg',
  electronics: 'offer-electronics.jpg',
  delivery: 'offer-delivery.webp',
  sunday: 'offer-sunday.webp',
  fashion: 'offer-fashion.jpg',
  default: 'offer-gift.jpg',
};

// Blog covers. Keyed by seed -> file.
export const BLOG_COVER_FILE: Record<string, string> = {
  snacks: 'blog-snacks.webp',
  smartphone: 'blog-smartphone.avif',
  skincare: 'blog-skincare.png',
  grocery: 'blog-grocery.webp',
  fitness: 'blog-fitness.jpg',
  home: 'log-home.jpg',
  default: 'blog-snacks.webp',
};

// Blog authors.
export const BLOG_AUTHOR_FILE: Record<string, string> = {
  anitha: 'author-anitha.jpg',
  tech: 'author-tech.webp',
  beauty: 'blog-author-beauty.jpg',
  kitchen: 'blog-author-kitchen.avif',
  coach: 'blog-author-coach.webp',
  green: 'blog-author-green.webp',
  default: 'author-anitha.jpg',
};

// Demo product images. Keyed by demo product id -> folder + files.
export const DEMO_IMAGE_FILES: Record<string, { folder: string; files: string[] }> = {
  'demo-headphones': {
    folder: 'demo/demo-wireless-headphones',
    files: ['demo-wireless-headphones-1.jpg', 'demo-wireless-headphones-2.webp', 'demo-wireless-headphones-3.webp'],
  },
  'demo-smartwatch': {
    folder: 'demo/demo-smart-watch',
    files: ['demo-smart-watch-1.avif', 'demo-smart-watch-2.webp', 'demo-smart-watch-3.webp'],
  },
  'demo-sneakers': {
    folder: 'demo/demo-classic-running-sneakers',
    files: ['demo-classic-running-sneakers-1.webp', 'demo-classic-running-sneakers-2.webp', 'demo-classic-running-sneakers-3.jpg'],
  },
  'demo-backpack': {
    folder: 'demo/emo-travel-backpack-40',
    files: ['emo-travel-backpack-40l-1.webp', 'emo-travel-backpack-40l-2.webp', 'emo-travel-backpack-40l-3.webp'],
  },
  'demo-glasses': {
    folder: 'demo/demo-polarized-sunglasses',
    files: ['demo-polarized-sunglasses-1.jpg', 'demo-polarized-sunglasses-2.jpg', 'demo-polarized-sunglasses-3.jpg'],
  },
};

/* -------------------------------------------------------------------------- */
/*  PUBLIC HELPERS  (same signatures as before — data files still work)        */
/* -------------------------------------------------------------------------- */

function slugify(s: string): string {
  return s
    .toLowerCase()
    .replace(/['’]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

/** Primary product image (local). '' → UI falls back to placeholder. */
export function productImage(opts: ImageSeedOptions): string {
  const key = opts.name || opts.category;
  const arr = PRODUCT_IMAGES[key];
  if (!arr || arr.length === 0) return '';
  return arr[0];
}

/** Gallery of images for a product (local). */
export function productGallery(opts: ImageSeedOptions): string[] {
  const key = opts.name || opts.category;
  const arr = PRODUCT_IMAGES[key];
  if (!arr || arr.length === 0) return [PLACEHOLDER];
  return arr;
}

/** Category image (local). Falls back to a generic category image. */
export function categoryImage(category: string, size = 1200): string {
  const file = CATEGORY_IMAGE_FILE[category] ?? CATEGORY_IMAGE_FILE.default;
  return P(`categories/${file}`);
}

/** Category banner (local). */
export function categoryBanner(category: string, size = 1600): string {
  const file = CATEGORY_BANNER_FILE[category] ?? CATEGORY_BANNER_FILE.default;
  return P(`category-banners/${file}`);
}

/**
 * Categories that have their OWN dedicated, distinct local banner image.
 * Categories NOT in this list share a sibling/fallback image, so they are
 * hidden from the browsable categories grid to avoid duplicate-looking tiles.
 */
export const DEDICATED_CATEGORY_SLUGS = [
  'mobiles-accessories',
  'computers-laptops',
  'fashion-men',
  'fashion-women',
  'fashion-kids',
  'shoes-footwear',
  'beauty-personal-care',
  'health-wellness',
  'grocery',
  'fresh-fruits',
  'dairy',
  'home-kitchen',
  'home-decor',
  'sports-fitness',
  'toys-games',
  'books',
  'pet-supplies',
  'musical-instruments',
  'gaming',
  'watches',
  'smart-home',
];

/** Brand logo (local). */
export function brandLogo(brand: string): string {
  const slug = slugify(brand);
  const file = BRAND_LOGO_FILE[slug] ?? BRAND_LOGO_FILE.default;
  return P(`brand-logos/${file}`);
}

/** Avatar (local testimonial avatars only; unknown → placeholder). */
export function avatar(seed = ''): string {
  const key = slugify(seed);
  if (!key) return PLACEHOLDER;
  const file = AVATAR_FILE[key] ?? AVATAR_FILE.default;
  return P(`testimonials/${file}`);
}

/** Hero banner image (local). */
export function bannerImage(seed = ''): string {
  const slug = slugify(seed);
  const file = HERO_BANNER_FILE[slug] ?? HERO_BANNER_FILE.default;
  return P(`hero-banners/${file}`);
}

/** Offer image (local). */
export function offerImage(seed = ''): string {
  const slug = slugify(seed);
  const file = OFFER_BANNER_FILE[slug] ?? OFFER_BANNER_FILE.default;
  return P(`offer-banners/${file}`);
}

/** Blog cover (local). */
export function blogImage(seed = ''): string {
  const slug = slugify(seed);
  const file = BLOG_COVER_FILE[slug] ?? BLOG_COVER_FILE.default;
  return P(`blog-covers/${file}`);
}

/** Blog author avatar (local). */
export function blogAuthor(seed = ''): string {
  const slug = slugify(seed);
  const file = BLOG_AUTHOR_FILE[slug] ?? BLOG_AUTHOR_FILE.default;
  return P(`blog-authors/${file}`);
}

/** Demo product images (local). */
export function demoImages(id: string): string[] {
  const entry = DEMO_IMAGE_FILES[id];
  if (!entry) return [PLACEHOLDER];
  return entry.files.map((f) => P(`${entry.folder}/${f}`));
}

/** Demo product primary image (local). */
export function demoImage(id: string): string {
  const arr = demoImages(id);
  return arr[0] || PLACEHOLDER;
}

// Products with no matching downloaded image (see IMAGE_MAPPING_REPORT.md).
export const PENDING_PHONES: string[] = [
  'Apple Pro Max 15',
  'Samsung 5G Smartphone',
  'OnePlus Nord 5G',
  'Xiaomi 108MP Camera Phone',
];

