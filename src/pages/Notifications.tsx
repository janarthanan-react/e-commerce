import React from 'react';
import { motion } from 'framer-motion';
import { Bell, Package, TicketPercent, Wallet, Info, CheckCheck } from 'lucide-react';
import { useStore } from '@/contexts';
import { timeAgo } from '@/utils/formatters';
import Breadcrumb from '@/components/ui/Breadcrumb';
import PageHeader from '@/components/ui/PageHeader';
import Button from '@/components/ui/Button';
import { EmptyState } from '@/components/ui';

const typeConfig = {
  order: { icon: Package, color: 'text-accent bg-accent/10' },
  offer: { icon: TicketPercent, color: 'text-danger bg-danger/10' },
  wallet: { icon: Wallet, color: 'text-success bg-success/10' },
  system: { icon: Info, color: 'text-warning bg-warning/10' },
};

export const Notifications: React.FC = () => {
  const { notifications, markAllRead } = useStore();

  return (
    <div className="container-x py-6 max-w-2xl">
      <Breadcrumb items={[{ label: 'Notifications' }]} />
      <PageHeader title="Notifications" subtitle="Stay updated on your orders & offers" icon={<Bell className="h-6 w-6" />} gradient="from-accent to-indigo-700"
        right={<Button variant="white" size="sm" onClick={markAllRead}><CheckCheck className="h-4 w-4" /> Mark all read</Button>} />

      {notifications.length === 0 ? (
        <EmptyState icon={<Bell className="h-12 w-12" />} title="No notifications" description="You're all caught up!" />
      ) : (
        <div className="space-y-3">
          {notifications.map((n, i) => {
            const cfg = typeConfig[n.type];
            return (
              <motion.div key={n.id} initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.05 }}
                className={`card p-4 flex gap-3 ${n.read ? 'opacity-70' : 'border-l-4 border-l-primary'}`}>
                <div className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 ${cfg.color}`}><cfg.icon className="h-5 w-5" /></div>
                <div className="flex-1">
                  <p className="font-semibold text-ink text-sm">{n.title}</p>
                  <p className="text-sm text-ink-light">{n.message}</p>
                  <p className="text-xs text-ink-light mt-1">{timeAgo(n.date)}</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default Notifications;
