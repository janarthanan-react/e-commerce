import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { User, ArrowLeft } from 'lucide-react';
import { useStore } from '@/contexts';
import Breadcrumb from '@/components/ui/Breadcrumb';
import Button from '@/components/ui/Button';

export const EditProfile: React.FC = () => {
  const { user, showToast } = useStore();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: user?.name || '',
    email: user?.email || '',
    phone: user?.phone || '',
  });

  const save = () => {
    showToast('Profile updated successfully');
    navigate('/profile');
  };

  return (
    <div className="container-x py-6 max-w-xl">
      <Breadcrumb items={[{ label: 'Edit Profile' }]} />
      <div className="card p-6">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center"><User className="h-7 w-7 text-primary" /></div>
          <div>
            <h1 className="text-xl font-extrabold text-ink font-display">Edit Profile</h1>
            <p className="text-sm text-ink-light">Update your personal information</p>
          </div>
        </div>
        <div className="space-y-4">
          <div>
            <label className="label mb-1 block">Full Name</label>
            <input className="input" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
          </div>
          <div>
            <label className="label mb-1 block">Email</label>
            <input className="input" type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
          </div>
          <div>
            <label className="label mb-1 block">Phone</label>
            <input className="input" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
          </div>
          <div className="flex gap-3 pt-2">
            <Button onClick={save} fullWidth>Save Changes</Button>
            <Button variant="ghost" onClick={() => navigate('/profile')}><ArrowLeft className="h-4 w-4" /> Back</Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EditProfile;
