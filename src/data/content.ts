import { Banner, Testimonial, BlogPost, FAQItem, Offer } from '@/types';
import { bannerImage, offerImage, avatar, blogImage, blogAuthor } from '@/utils/images';

export const banners: Banner[] = [
  { id: 'bn1', title: 'Mega Electronics Sale', subtitle: 'Up to 60% off on mobiles, laptops & more', image: bannerImage('electronics'), badge: 'Biggest Sale', cta: 'Shop Now', link: '/flash-sale', gradient: 'from-accent to-blue-800' },
{ id: 'bn2', title: 'Fresh Grocery @ Doorstep', subtitle: 'Farm-fresh in under 20 minutes', image: bannerImage('grocery'), badge: 'Super Fast', cta: 'Order Grocery', link: '/category/grocery', gradient: 'from-primary to-primary-800' },
  { id: 'bn3', title: 'Fashion Fest', subtitle: 'New season styles from top brands', image: bannerImage('fashion'), badge: 'New Season', cta: 'Explore Fashion', link: '/category/fashion-men', gradient: 'from-pink-500 to-rose-700' },
  { id: 'bn4', title: 'Home Makeover', subtitle: 'Premium decor & furniture deals', image: bannerImage('home'), badge: 'Up to 50%', cta: 'Discover', link: '/category/home-kitchen', gradient: 'from-amber-500 to-orange-600' },
  { id: 'bn5', title: 'JANZO Rewards Fest', subtitle: 'Spin the wheel, earn coins daily', image: bannerImage('reward'), badge: 'Play & Win', cta: 'Claim Rewards', link: '/rewards', gradient: 'from-secondary to-amber-500' },
  { id: 'bn6', title: 'Brand Store Launch', subtitle: 'Apple, Samsung, Nike & 40+ brands', image: bannerImage('brands'), badge: 'New Stores', cta: 'Visit Brands', link: '/brands', gradient: 'from-indigo-500 to-purple-700' },
];

export const offers: Offer[] = [
{ id: 'o1', title: 'First Order Delight', description: 'Flat ₹100 off on your first order above ₹499', code: 'WELCOME100', image: offerImage('gift'), gradient: 'from-primary to-primary-800', validTill: '31 Dec 2025', discount: '₹100 OFF', tag: 'First Order' },
  { id: 'o2', title: 'Grocery Saver', description: '30% off up to ₹150 on grocery essentials', code: 'GROCERY30', image: offerImage('grocery'), gradient: 'from-lime-500 to-green-700', validTill: '15 days', discount: '30% OFF' },
  { id: 'o3', title: 'Electronics Mega Deal', description: 'Get 10% cashback up to ₹2,500 on electronics', code: 'MEGA500', image: offerImage('electronics'), gradient: 'from-blue-500 to-indigo-700', validTill: 'This week', discount: '10% CB', tag: 'Cashback' },
  { id: 'o4', title: 'Free Delivery', description: 'Enjoy free delivery on all orders above ₹499', code: 'FREESHIP', image: offerImage('delivery'), gradient: 'from-accent to-blue-800', validTill: 'Always', discount: 'FREE' },
  { id: 'o5', title: 'Super Sunday', description: 'Flat 20% off up to ₹200 every Sunday', code: 'SUPER20', image: offerImage('sunday'), gradient: 'from-purple-500 to-fuchsia-700', validTill: 'Every Sunday', discount: '20% OFF', tag: 'Weekend' },
  { id: 'o6', title: 'Fashion Frenzy', description: '40% off on fashion & footwear from top brands', code: 'FASHION40', image: offerImage('fashion'), gradient: 'from-pink-500 to-rose-600', validTill: 'This weekend', discount: '40% OFF' },
];

export const testimonials: Testimonial[] = [
  { id: 't1', name: 'Priya Sharma', role: 'Verified Customer · Madurai', avatar: avatar('priya'), rating: 5, text: 'JANZO is incredibly fast! My groceries arrived within 15 minutes. The packaging was perfect and everything was fresh.' },
  { id: 't2', name: 'Aravind Kumar', role: 'Loyal Member · Palanganatham', avatar: avatar('aravind'), rating: 5, text: 'The electronics deals are unbeatable. Bought a flagship phone at a great price and got rewards coins too. Amazing app!' },
  { id: 't3', name: 'Meena Rajagopal', role: 'Verified Customer · Madurai', avatar: avatar('meena'), rating: 4, text: 'Love the scratch cards and spin wheel. Winning coupons is so much fun and I always save on my orders.' },
  { id: 't4', name: 'Vikram Thangavel', role: 'Premium Member', avatar: avatar('vikram'), rating: 5, text: 'Delivery is always on time and the quality of fresh fruits is top notch. JANZO has become my daily app.' },
  { id: 't5', name: 'Divya Lakshmi', role: 'Verified Customer', avatar: avatar('divya'), rating: 5, text: 'Beautiful UI and super smooth experience. Order tracking is live and accurate. Highly recommended!' },
  { id: 't6', name: 'Rahul Menon', role: 'First Order Customer', avatar: avatar('rahul'), rating: 4, text: 'Great first order discount and fast delivery to my area in Madurai. Will definitely order again.' },
];

export const blogPosts: BlogPost[] = [
  { id: 'b1', title: '10 Quick Healthy Snacks to Keep You Energized', excerpt: 'Busy schedule? These quick, healthy snack ideas will keep your energy up all day without the guilt.', image: blogImage('snacks'), author: 'Dr. Anitha', authorAvatar: blogAuthor('anitha'), date: '2025-03-12', readTime: '5 min', category: 'Health', tags: ['health', 'snacks', 'lifestyle'], content: ['It is snack time at every hour of the day. And more often than not, we reach for something that is quick but not necessarily healthy.', 'In this guide, we share 10 snacks that are both delicious and nourishing — from roasted chana to energy bites.', 'Stay tuned for a bonus recipe from our in-house nutritionist!'] },
  { id: 'b2', title: 'How to Choose the Perfect Smartphone in 2025', excerpt: 'Confused between spec sheets? Here is a simple guide to picking the right phone for your needs and budget.', image: blogImage('smartphone'), author: 'Tech Desk', authorAvatar: blogAuthor('tech'), date: '2025-03-08', readTime: '7 min', category: 'Tech', tags: ['tech', 'mobile', 'buying-guide'], content: ['Choosing a smartphone goes beyond just the processor. Camera, battery, display and software updates all matter.', 'We break down what you really need versus what is marketing hype.', 'Whether you are a gamer or a photography buff, we have a recommendation for you.'] },
  { id: 'b3', title: 'Monsoon Skincare Routine for Glowing Skin', excerpt: 'Humidity and rain can take a toll on your skin. Here is a simple monsoon skincare routine to keep it glowing.', image: blogImage('skincare'), author: 'Beauty Editor', authorAvatar: blogAuthor('beauty'), date: '2025-03-01', readTime: '6 min', category: 'Beauty', tags: ['beauty', 'skincare', 'monsoon'], content: ['Monsoon brings humidity, which can clog pores and cause breakouts.', 'Switch to a lighter, gel-based moisturizer and don\'t skip sunscreen even when cloudy.', 'Our step-by-step routine will keep your skin fresh and dewy all season.'] },
  { id: 'b4', title: 'A Guide to Madurai\'s Finest Home-Cooked Must-Haves', excerpt: 'From filter coffee to banana chips, stock up your kitchen with Madurai\'s essential pantry staples.', image: blogImage('grocery'), author: 'Janzo Kitchen', authorAvatar: blogAuthor('kitchen'), date: '2025-02-24', readTime: '4 min', category: 'Lifestyle', tags: ['food', 'madurai', 'pantry'], content: ['Madurai is a food lover\'s paradise, and your pantry should reflect that.', 'Here are the must-have staples for authentic Madurai cooking, from aromatic spices to fresh produce.', 'Everything is just a tap away on JANZO.'] },
  { id: 'b5', title: 'Top Fitness Gear to Kickstart Your Workout', excerpt: 'Thinking of starting a fitness journey? These essential pieces of gear will get you started on the right foot.', image: blogImage('fitness'), author: 'Fitness Coach', authorAvatar: blogAuthor('coach'), date: '2025-02-18', readTime: '6 min', category: 'Fitness', tags: ['fitness', 'workout', 'gear'], content: ['Consistency matters more than fancy gear, but the right gear helps.', 'From non-slip yoga mats to adjustable dumbbells, here is what we recommend.', 'Start small, stay consistent, and let us supply the equipment.'] },
  { id: 'b6', title: 'Sustainable Living: Eco-Friendly Kitchen Swaps', excerpt: 'Small swaps can make a big difference. Discover eco-friendly alternatives for your everyday kitchen.', image: blogImage('home'), author: 'Green Living', authorAvatar: blogAuthor('green'), date: '2025-02-10', readTime: '5 min', category: 'Lifestyle', tags: ['eco', 'kitchen', 'sustainable'], content: ['Reusable bottles, cloth bags, and steel straws are just the beginning.', 'Here are practical, easy eco-swaps for a more sustainable kitchen.', 'Go green without compromising on convenience.'] },
];

export const faqs: FAQItem[] = [
  { id: 'f1', question: 'How fast is JANZO delivery?', answer: 'In Palanganatham and nearby Madurai areas, most orders arrive within 15-40 minutes. You can also choose a convenience delivery slot while checking out.', category: 'Orders' },
  { id: 'f2', question: 'What is the minimum order for free delivery?', answer: 'Free delivery is available on all orders above ₹499. Orders below that amount have a nominal delivery fee of ₹49.', category: 'Delivery' },
  { id: 'f3', question: 'How do I apply a coupon?', answer: 'Go to your cart, tap "Apply Coupon", enter the code (e.g., WELCOME100), and the discount will be reflected instantly. You can also apply coupons from the Offers page.', category: 'Payments' },
  { id: 'f4', question: 'Can I pay using UPI or Cash on Delivery?', answer: 'Yes! We support UPI (GPay, PhonePe, Paytm), Credit/Debit cards, Net Banking, JANZO Wallet, Gift Cards, and Cash on Delivery.', category: 'Payments' },
  { id: 'f5', question: 'How do I return a product?', answer: 'Most products come with a 7-day replacement policy. Go to My Orders, select the order, and choose Return. Delivery partners will collect the item from your doorstep.', category: 'Returns' },
  { id: 'f6', question: 'How do I earn reward coins?', answer: 'Log in daily for bonuses, spin the wheel, play scratch cards, and earn coins on every purchase. Coins can be redeemed as discounts at checkout.', category: 'Rewards' },
  { id: 'f7', question: 'Which areas do you deliver to in Madurai?', answer: 'We currently deliver across Madurai city including Palanganatham, Anna Nagar, K.K. Nagar, Bypass Road, and more. Enter your pincode to check availability.', category: 'Delivery' },
  { id: 'f8', question: 'How do I track my order?', answer: 'Go to My Orders and select "Track Order". You\'ll see live status updates from confirmed to out-for-delivery.', category: 'Orders' },
  { id: 'f9', question: 'Can I reschedule or cancel an order?', answer: 'Yes, you can cancel or reschedule an order before it is packed. Once packed, cancellation may not be possible for certain items.', category: 'Orders' },
  { id: 'f10', question: 'How do I become a JANZO seller?', answer: 'Visit the "Become a Seller" page, fill in your details, and our team will reach out to help you set up your store within 48 hours.', category: 'Seller' },
];

export const trendingSearches = ['iPhone', 'Nike', 'Basmati Rice', 'Sneakers', 'Smart Watch', 'Protein', 'Lipstick', 'Guitar'];

export const notificationTemplates = [
  { title: 'Order Delivered', message: 'Your order #ZYN10023 has been delivered. Enjoy!', type: 'order' as const },
  { title: 'Mega Sale Live!', message: 'Up to 60% off on electronics. Grab them now.', type: 'offer' as const },
  { title: 'Coins Credited', message: 'You earned 50 reward coins on your purchase.', type: 'wallet' as const },
  { title: 'Flash Deal Alert', message: 'Today\'s flash sale is ending soon. Don\'t miss out!', type: 'offer' as const },
];
