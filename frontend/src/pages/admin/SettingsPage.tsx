import { useState, useEffect } from 'react';
import { Save, Phone, CreditCard, Home as HomeIcon, Instagram, Music2, ShieldCheck, Eye, EyeOff } from 'lucide-react';
import { useAdminSettings, useUpdateSettings } from '@/hooks/admin/useAdminSettings';
import { useChangePassword } from '@/hooks/admin/useAdminAuth';
import LoadingSpinner from '@/components/ui/LoadingSpinner';
import { SiteSettings } from '@/types';

function SecuritySection() {
  const { mutate: changePassword, isPending, error } = useChangePassword();
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPasswords, setShowPasswords] = useState(false);

  const mismatch = confirmPassword.length > 0 && newPassword !== confirmPassword;
  const canSubmit = currentPassword.length > 0 && newPassword.length >= 8 && !mismatch;

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!canSubmit) return;
    changePassword(
      { currentPassword, newPassword },
      {
        onSuccess: () => {
          setCurrentPassword('');
          setNewPassword('');
          setConfirmPassword('');
        },
      }
    );
  }

  return (
    <section className="bg-white rounded-2xl shadow-sm p-6">
      <div className="flex items-center gap-2.5 mb-5">
        <div className="p-2 bg-olive/10 rounded-xl">
          <ShieldCheck className="h-5 w-5 text-olive-dark" />
        </div>
        <div>
          <h2 className="font-heading text-base font-semibold text-charcoal">Account Security</h2>
          <p className="text-xs text-charcoal/40">Change your admin login password</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        {error && (
          <div className="px-4 py-3 bg-red-50 border border-red-200 rounded-xl text-sm text-red-600">
            {error.message}
          </div>
        )}
        <div>
          <label className="block text-sm font-medium text-charcoal mb-1.5">Current Password</label>
          <input
            type={showPasswords ? 'text' : 'password'}
            className="input"
            value={currentPassword}
            onChange={(e) => setCurrentPassword(e.target.value)}
            autoComplete="current-password"
          />
        </div>
        <div className="grid sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-charcoal mb-1.5">New Password</label>
            <input
              type={showPasswords ? 'text' : 'password'}
              className="input"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              autoComplete="new-password"
              minLength={8}
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-charcoal mb-1.5">Confirm New Password</label>
            <input
              type={showPasswords ? 'text' : 'password'}
              className={`input ${mismatch ? 'input-error' : ''}`}
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              autoComplete="new-password"
            />
            {mismatch && <p className="text-red-500 text-xs mt-1">Passwords don't match.</p>}
          </div>
        </div>
        <button
          type="button"
          onClick={() => setShowPasswords((s) => !s)}
          className="flex items-center gap-1.5 text-xs text-charcoal/50 hover:text-charcoal"
        >
          {showPasswords ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
          {showPasswords ? 'Hide' : 'Show'} passwords
        </button>
        <button
          type="submit"
          disabled={!canSubmit || isPending}
          className="btn-primary w-full justify-center disabled:opacity-60"
        >
          {isPending ? 'Updating...' : 'Update Password'}
        </button>
      </form>
    </section>
  );
}

const DEFAULT_SETTINGS: SiteSettings = {
  phone: '',
  whatsappNumber: '',
  email: '',
  instagramHandle: '',
  instagramUrl: '',
  tiktokHandle: '',
  tiktokUrl: '',
  location: '',
  bankName: '',
  bankAccountName: '',
  bankAccountNumber: '',
  heroHeadline: '',
  heroSubtext: '',
  heroTagline: '',
  brandStoryHeading: '',
  brandStoryText: '',
};

export default function SettingsPage() {
  const { data: settings, isLoading } = useAdminSettings();
  const { mutate: saveSettings, isPending: isSaving } = useUpdateSettings();

  const [form, setForm] = useState<SiteSettings>(DEFAULT_SETTINGS);
  const [dirty, setDirty] = useState(false);

  useEffect(() => {
    if (settings) {
      setForm(settings);
      setDirty(false);
    }
  }, [settings]);

  const set = <K extends keyof SiteSettings>(key: K, value: SiteSettings[K]) => {
    setForm((f) => ({ ...f, [key]: value }));
    setDirty(true);
  };

  const handleSave = () => {
    saveSettings(form, { onSuccess: () => setDirty(false) });
  };

  if (isLoading) return <LoadingSpinner />;

  const waPreview = form.whatsappNumber ? `https://wa.me/${form.whatsappNumber}` : null;

  return (
    <div className="p-6 max-w-2xl mx-auto">
      <div className="mb-6">
        <h1 className="font-heading text-2xl text-charcoal font-semibold">Settings</h1>
        <p className="text-charcoal/40 text-sm mt-1">
          Update contact info, payment details, and homepage content.
        </p>
      </div>

      <div className="space-y-5">
        {/* ── Contact Info ─────────────────────────────────────────────── */}
        <section className="bg-white rounded-2xl shadow-sm p-6">
          <div className="flex items-center gap-2.5 mb-5">
            <div className="p-2 bg-green-100 rounded-xl">
              <Phone className="h-5 w-5 text-green-600" />
            </div>
            <div>
              <h2 className="font-heading text-base font-semibold text-charcoal">Contact Info</h2>
              <p className="text-xs text-charcoal/40">Shown in the header, footer, and Contact page</p>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-charcoal mb-1.5">Phone</label>
              <input className="input" value={form.phone} onChange={(e) => set('phone', e.target.value)} />
            </div>
            <div>
              <label className="block text-sm font-medium text-charcoal mb-1.5">WhatsApp Number</label>
              <input
                className="input font-mono"
                value={form.whatsappNumber}
                onChange={(e) => set('whatsappNumber', e.target.value.replace(/[^\d]/g, ''))}
                placeholder="2348012345678"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-charcoal mb-1.5">Email</label>
              <input className="input" value={form.email} onChange={(e) => set('email', e.target.value)} />
            </div>
            <div>
              <label className="block text-sm font-medium text-charcoal mb-1.5">Location</label>
              <input className="input" value={form.location} onChange={(e) => set('location', e.target.value)} />
            </div>
            <div>
              <label className="flex items-center gap-1.5 text-sm font-medium text-charcoal mb-1.5">
                <Instagram className="h-3.5 w-3.5" /> Instagram Handle
              </label>
              <input className="input" value={form.instagramHandle} onChange={(e) => set('instagramHandle', e.target.value)} />
            </div>
            <div>
              <label className="block text-sm font-medium text-charcoal mb-1.5">Instagram URL</label>
              <input className="input" value={form.instagramUrl} onChange={(e) => set('instagramUrl', e.target.value)} />
            </div>
            <div>
              <label className="flex items-center gap-1.5 text-sm font-medium text-charcoal mb-1.5">
                <Music2 className="h-3.5 w-3.5" /> TikTok Handle
              </label>
              <input className="input" value={form.tiktokHandle} onChange={(e) => set('tiktokHandle', e.target.value)} />
            </div>
            <div>
              <label className="block text-sm font-medium text-charcoal mb-1.5">TikTok URL</label>
              <input className="input" value={form.tiktokUrl} onChange={(e) => set('tiktokUrl', e.target.value)} />
            </div>
          </div>

          {waPreview && (
            <a href={waPreview} target="_blank" rel="noreferrer" className="inline-block text-xs text-green-600 hover:underline mt-3">
              Test link: {waPreview}
            </a>
          )}
        </section>

        {/* ── Bank / Payment ───────────────────────────────────────────── */}
        <section className="bg-white rounded-2xl shadow-sm p-6">
          <div className="flex items-center gap-2.5 mb-5">
            <div className="p-2 bg-ember/10 rounded-xl">
              <CreditCard className="h-5 w-5 text-ember" />
            </div>
            <div>
              <h2 className="font-heading text-base font-semibold text-charcoal">Bank / Payment Details</h2>
              <p className="text-xs text-charcoal/40">For customers paying by bank transfer</p>
            </div>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-charcoal mb-1.5">Bank Name</label>
              <input className="input" value={form.bankName} onChange={(e) => set('bankName', e.target.value)} placeholder="e.g. GTBank" />
            </div>
            <div>
              <label className="block text-sm font-medium text-charcoal mb-1.5">Account Name</label>
              <input className="input" value={form.bankAccountName} onChange={(e) => set('bankAccountName', e.target.value)} />
            </div>
            <div>
              <label className="block text-sm font-medium text-charcoal mb-1.5">Account Number</label>
              <input
                className="input font-mono tracking-widest"
                value={form.bankAccountNumber}
                onChange={(e) => set('bankAccountNumber', e.target.value.replace(/\D/g, '').slice(0, 10))}
                maxLength={10}
              />
            </div>
          </div>
        </section>

        {/* ── Homepage Content ─────────────────────────────────────────── */}
        <section className="bg-white rounded-2xl shadow-sm p-6">
          <div className="flex items-center gap-2.5 mb-5">
            <div className="p-2 bg-gold/20 rounded-xl">
              <HomeIcon className="h-5 w-5 text-gold-dark" />
            </div>
            <div>
              <h2 className="font-heading text-base font-semibold text-charcoal">Homepage Content</h2>
              <p className="text-xs text-charcoal/40">Hero and brand story copy on the Home page</p>
            </div>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-charcoal mb-1.5">Hero Headline</label>
              <input className="input" value={form.heroHeadline} onChange={(e) => set('heroHeadline', e.target.value)} />
            </div>
            <div>
              <label className="block text-sm font-medium text-charcoal mb-1.5">Hero Subtext</label>
              <textarea rows={2} className="input resize-none" value={form.heroSubtext} onChange={(e) => set('heroSubtext', e.target.value)} />
            </div>
            <div>
              <label className="block text-sm font-medium text-charcoal mb-1.5">Hero Tagline (script accent)</label>
              <input className="input" value={form.heroTagline} onChange={(e) => set('heroTagline', e.target.value)} />
            </div>
            <div>
              <label className="block text-sm font-medium text-charcoal mb-1.5">Brand Story Heading</label>
              <input className="input" value={form.brandStoryHeading} onChange={(e) => set('brandStoryHeading', e.target.value)} />
            </div>
            <div>
              <label className="block text-sm font-medium text-charcoal mb-1.5">Brand Story Text</label>
              <textarea
                rows={4}
                className="input resize-none"
                value={form.brandStoryText}
                onChange={(e) => set('brandStoryText', e.target.value)}
              />
              <p className="text-xs text-charcoal/40 mt-1">Leave a blank line between paragraphs.</p>
            </div>
          </div>
        </section>
      </div>

      <button
        type="button"
        onClick={handleSave}
        disabled={isSaving || !dirty}
        className="btn-primary mt-6 w-full flex items-center justify-center gap-2 disabled:opacity-60"
      >
        <Save className="h-4 w-4" />
        {isSaving ? 'Saving…' : dirty ? 'Save Settings' : 'No Changes'}
      </button>

      <div className="mt-5">
        <SecuritySection />
      </div>
    </div>
  );
}
