import React from 'react';
import { ShieldCheck } from 'lucide-react';
import PageHeader from '@/components/ui/PageHeader';
import Breadcrumb from '@/components/ui/Breadcrumb';

const sections = [
  { title: '1. Information We Collect', body: 'We collect information you provide directly such as your name, email, phone number, delivery address, and payment details when you create an account or place an order. We also automatically collect usage data like device type, browser, and pages visited to improve our services.' },
  { title: '2. How We Use Your Information', body: 'Your information is used to process orders, provide delivery updates, personalize your shopping experience, send promotional offers (with your consent), and improve our platform\'s performance and security.' },
  { title: '3. Data Security', body: 'We implement industry-standard encryption (SSL/TLS), secure payment gateways, and strict access controls to protect your personal and financial information. We never sell your personal data to third parties.' },
  { title: '4. Sharing of Information', body: 'We share necessary information only with delivery partners to fulfill your orders and with payment processors to complete transactions. We do not share your data with unrelated third parties for marketing purposes.' },
  { title: '5. Your Rights', body: 'You have the right to access, update, or delete your personal information at any time through your account settings. You may also opt out of marketing communications at any time.' },
  { title: '6. Cookies', body: 'We use cookies to enhance functionality, remember your preferences, and analyze traffic. You can control cookie settings through your browser at any time.' },
  { title: '7. Contact Us', body: 'For any privacy-related questions or requests, please contact our Data Protection Officer at privacy@janzo.in.' },
];

export const Privacy: React.FC = () => {
  return (
    <div className="container-x py-6 max-w-3xl">
      <Breadcrumb items={[{ label: 'Privacy Policy' }]} />
      <PageHeader title="Privacy Policy" subtitle="How we handle your data" icon={<ShieldCheck className="h-6 w-6" />} gradient="from-accent to-indigo-700" />
      <div className="card p-6 space-y-4">
        <p className="text-sm text-ink-light">Last updated: March 2025</p>
        {sections.map((s) => (
          <div key={s.title}>
            <h3 className="font-bold text-ink mb-1">{s.title}</h3>
            <p className="text-sm text-ink-light leading-relaxed">{s.body}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Privacy;
