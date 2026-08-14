import React from 'react';
import { motion } from 'framer-motion';
import { Truck, Gift, Zap } from 'lucide-react';
import { Link } from 'react-router-dom';

const messages = [
  { icon: <Truck className="h-3.5 w-3.5" />, text: 'Free delivery on orders above ₹499', link: '/offers' },
  { icon: <Gift className="h-3.5 w-3.5" />, text: 'Use code WELCOME100 for ₹100 off', link: '/coupons' },
  { icon: <Zap className="h-3.5 w-3.5" />, text: 'Flash Sale live — up to 60% off', link: '/flash-sale' },
];

export const AnnouncementBar: React.FC = () => {
  const [active, setActive] = React.useState(0);
  React.useEffect(() => {
    const id = setInterval(() => setActive((a) => (a + 1) % messages.length), 3500);
    return () => clearInterval(id);
  }, []);

  return (
<div className="bg-gradient-to-r from-primary via-primary-700 to-primary text-white overflow-hidden">
      <div className="container-x flex items-center justify-center gap-2 py-1.5 text-xs font-medium">
        <motion.div
          key={active}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center gap-2"
        >
          {messages[active].icon}
          <Link to={messages[active].link} className="hover:underline">
            {messages[active].text}
          </Link>
        </motion.div>
      </div>
    </div>
  );
};

export default AnnouncementBar;
