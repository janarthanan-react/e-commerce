import React, { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import Header from './Header';
import Footer from './Footer';
import BottomNavigation from './BottomNavigation';
import CartDrawer from './CartDrawer';
import BackToTop from './BackToTop';
import AnnouncementBar from './AnnouncementBar';
import ToastContainer from '@/components/ui/Toast';

export const Layout: React.FC = () => {
  const { pathname } = useLocation();

  // Scroll to top on every route change so client-side navigations
  // (e.g. clicking a category or reward) start from the top, ensuring
  // whileInView content always renders.
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
  }, [pathname]);

  return (
    <div className="min-h-screen flex flex-col">
      <AnnouncementBar />
      <Header />
<main className="flex-1">
        <AnimatePresence initial={false}>
          <motion.div
            key={pathname}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.18 }}
          >
            <Outlet />
          </motion.div>
        </AnimatePresence>
      </main>
      <Footer />
      <BottomNavigation />
      <CartDrawer />
      <BackToTop />
      <ToastContainer />
    </div>
  );
};

export default Layout;
