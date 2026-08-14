import React from 'react';
import { FileText } from 'lucide-react';
import PageHeader from '@/components/ui/PageHeader';
import Breadcrumb from '@/components/ui/Breadcrumb';

const sections = [
  { title: '1. Acceptance of Terms', body: 'By accessing or using the JANZO platform, you agree to be bound by these Terms and Conditions. If you do not agree, please do not use our services.' },
  { title: '2. Eligibility', body: 'You must be at least 18 years old to use JANZO. By using the platform, you represent that you meet this requirement and the information you provide is accurate.' },
  { title: '3. Orders & Pricing', body: 'All prices are in Indian Rupees (INR) and include applicable taxes unless stated otherwise. We reserve the right to change prices and reject or cancel orders due to pricing errors, stock unavailability, or suspected fraud.' },
  { title: '4. Account & Security', body: 'You are responsible for maintaining the confidentiality of your account credentials and for all activity under your account. Notify us immediately of any unauthorized use.' },
  { title: '5. Intellectual Property', body: 'All content on JANZO including logos, designs, text, images, and software are the property of JANZO and protected by intellectual property laws. Reproduction without permission is prohibited.' },
  { title: '6. Limitation of Liability', body: 'JANZO shall not be liable for any indirect, incidental, or consequential damages arising from the use of our services. Our maximum liability is limited to the amount paid for the relevant order.' },
  { title: '7. Governing Law', body: 'These terms are governed by the laws of India. Any disputes shall be subject to the exclusive jurisdiction of the courts of Madurai, Tamil Nadu.' },
];

export const Terms: React.FC = () => {
  return (
    <div className="container-x py-6 max-w-3xl">
      <Breadcrumb items={[{ label: 'Terms & Conditions' }]} />
      <PageHeader title="Terms & Conditions" subtitle="Please read carefully" icon={<FileText className="h-6 w-6" />} gradient="from-primary to-emerald-700" />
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

export default Terms;
