import React from 'react';
import { Routes, Route } from 'react-router-dom';
import { Layout } from '@/components/layout';
import Home from '@/pages/Home';

// Product & shopping
import Categories from '@/pages/Categories';
import CategoryDetails from '@/pages/CategoryDetails';
import AllProducts from '@/pages/AllProducts';
import ProductDetails from '@/pages/ProductDetails';
import Search from '@/pages/Search';
import Cart from '@/pages/Cart';
import Wishlist from '@/pages/Wishlist';
import Compare from '@/pages/Compare';
import Checkout from '@/pages/Checkout';
import Payment from '@/pages/Payment';
import OrderSuccess from '@/pages/OrderSuccess';
import OrderFailed from '@/pages/OrderFailed';

// Orders & account
import Orders from '@/pages/Orders';
import TrackOrder from '@/pages/TrackOrder';
import Invoice from '@/pages/Invoice';
import Profile from '@/pages/Profile';
import EditProfile from '@/pages/EditProfile';
import SavedAddresses from '@/pages/SavedAddresses';
import PaymentMethods from '@/pages/PaymentMethods';
import Wallet from '@/pages/Wallet';
import Notifications from '@/pages/Notifications';

// Deals & offers
import Offers from '@/pages/Offers';
import Coupons from '@/pages/Coupons';
import GiftCards from '@/pages/GiftCards';
import FlashSale from '@/pages/FlashSale';
import TodaysDeals from '@/pages/TodaysDeals';
import Trending from '@/pages/Trending';
import BestSellers from '@/pages/BestSellers';
import NewArrivals from '@/pages/NewArrivals';
import Brands from '@/pages/Brands';
import BrandDetails from '@/pages/BrandDetails';

// Rewards & games
import Rewards from '@/pages/Rewards';
import ScratchCard from '@/pages/ScratchCard';
import SpinWheel from '@/pages/SpinWheel';
import ReferEarn from '@/pages/ReferEarn';

// Auth
import Login from '@/pages/Login';
import Register from '@/pages/Register';
import ForgotPassword from '@/pages/ForgotPassword';
import OTP from '@/pages/OTP';

// Support & info
import Help from '@/pages/Help';
import FAQ from '@/pages/FAQ';
import Contact from '@/pages/Contact';
import LiveChat from '@/pages/LiveChat';
import Blog from '@/pages/Blog';
import BlogPost from '@/pages/BlogPost';
import About from '@/pages/About';
import Privacy from '@/pages/Privacy';
import Terms from '@/pages/Terms';
import Refund from '@/pages/Refund';
import Shipping from '@/pages/Shipping';
import Cancellation from '@/pages/Cancellation';
import Location from '@/pages/Location';

// dashboards & misc
import SellerDashboard from '@/pages/SellerDashboard';
import AdminDashboard from '@/pages/AdminDashboard';
import AnalyticsDashboard from '@/pages/AnalyticsDashboard';
import Error404 from '@/pages/Error404';
import ComingSoon from '@/pages/ComingSoon';

const App: React.FC = () => {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />

        {/* Product & shopping */}
        <Route path="/categories" element={<Categories />} />
        <Route path="/category/:slug" element={<CategoryDetails />} />
        <Route path="/products" element={<AllProducts />} />
        <Route path="/product/:id" element={<ProductDetails />} />
        <Route path="/search" element={<Search />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/wishlist" element={<Wishlist />} />
        <Route path="/compare" element={<Compare />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/payment" element={<Payment />} />
        <Route path="/order-success" element={<OrderSuccess />} />
        <Route path="/order-failed" element={<OrderFailed />} />

        {/* Orders & account */}
        <Route path="/orders" element={<Orders />} />
        <Route path="/track-order" element={<TrackOrder />} />
        <Route path="/invoice/:orderId" element={<Invoice />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/edit-profile" element={<EditProfile />} />
        <Route path="/addresses" element={<SavedAddresses />} />
        <Route path="/payment-methods" element={<PaymentMethods />} />
        <Route path="/wallet" element={<Wallet />} />
        <Route path="/notifications" element={<Notifications />} />

        {/* Deals & offers */}
        <Route path="/offers" element={<Offers />} />
        <Route path="/coupons" element={<Coupons />} />
        <Route path="/gift-cards" element={<GiftCards />} />
        <Route path="/flash-sale" element={<FlashSale />} />
        <Route path="/todays-deals" element={<TodaysDeals />} />
        <Route path="/trending" element={<Trending />} />
        <Route path="/best-sellers" element={<BestSellers />} />
        <Route path="/new-arrivals" element={<NewArrivals />} />
        <Route path="/brands" element={<Brands />} />
        <Route path="/brand/:slug" element={<BrandDetails />} />

        {/* Rewards & games */}
        <Route path="/rewards" element={<Rewards />} />
        <Route path="/scratch-card" element={<ScratchCard />} />
        <Route path="/spin-wheel" element={<SpinWheel />} />
        <Route path="/refer-earn" element={<ReferEarn />} />

        {/* Auth */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/otp" element={<OTP />} />

        {/* Support & info */}
        <Route path="/help" element={<Help />} />
        <Route path="/faq" element={<FAQ />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/live-chat" element={<LiveChat />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/blog/:id" element={<BlogPost />} />
        <Route path="/about" element={<About />} />
        <Route path="/privacy" element={<Privacy />} />
        <Route path="/terms" element={<Terms />} />
        <Route path="/refund" element={<Refund />} />
        <Route path="/shipping" element={<Shipping />} />
        <Route path="/cancellation" element={<Cancellation />} />
        <Route path="/location" element={<Location />} />

        {/* dashboards & misc */}
        <Route path="/seller-dashboard" element={<SellerDashboard />} />
        <Route path="/admin" element={<AdminDashboard />} />
        <Route path="/analytics" element={<AnalyticsDashboard />} />
        <Route path="/coming-soon" element={<ComingSoon />} />
        <Route path="*" element={<Error404 />} />
      </Route>
    </Routes>
  );
};

export default App;
