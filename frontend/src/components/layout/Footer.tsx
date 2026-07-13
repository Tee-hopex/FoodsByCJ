import { Link } from 'react-router-dom';
import { Instagram, Music2, Mail, Phone, MapPin } from 'lucide-react';
import Logo from '@/components/ui/Logo';
import { useSiteSettings } from '@/hooks/useSiteSettings';

export default function Footer() {
  const { data: settings } = useSiteSettings();

  return (
    <footer className="bg-charcoal text-cream/80">
      <div className="container-custom py-14 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link to="/" className="inline-block mb-4">
              <Logo className="h-12" variant="light" />
            </Link>
            <p className="font-script text-xl text-gold mb-2 leading-none">A little spice, a lot of love</p>
            <p className="font-body text-sm leading-relaxed text-cream/60 mb-6">
              Freshly baked treats, homemade snacks, and full Nigerian meals — made with love,
              served with pride.
            </p>
            <div className="flex gap-3">
              <a
                href={settings?.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-full bg-cream/10 hover:bg-ember/40 transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="h-4 w-4" />
              </a>
              <a
                href={settings?.tiktokUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-full bg-cream/10 hover:bg-ember/40 transition-colors"
                aria-label="TikTok"
              >
                <Music2 className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-heading text-cream text-base mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {[
                { to: '/', label: 'Home' },
                { to: '/menu', label: 'Menu' },
                { to: '/gallery', label: 'Gallery' },
                { to: '/about', label: 'About Us' },
                { to: '/booking', label: 'Book an Event' },
              ].map(({ to, label }) => (
                <li key={to}>
                  <Link to={to} className="text-sm hover:text-gold transition-colors">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-heading text-cream text-base mb-4">Contact Us</h4>
            <ul className="space-y-3">
              <li className="flex items-center gap-2 text-sm">
                <Phone className="h-4 w-4 text-gold shrink-0" />
                <a href={`tel:+${settings?.whatsappNumber}`} className="hover:text-gold transition-colors">
                  {settings?.phone}
                </a>
              </li>
              <li className="flex items-center gap-2 text-sm">
                <Mail className="h-4 w-4 text-gold shrink-0" />
                <a href={`mailto:${settings?.email}`} className="hover:text-gold transition-colors">
                  {settings?.email}
                </a>
              </li>
              <li className="flex items-start gap-2 text-sm">
                <MapPin className="h-4 w-4 text-gold shrink-0 mt-0.5" />
                <span>{settings?.location}</span>
              </li>
            </ul>
          </div>

          {/* CTA */}
          <div>
            <h4 className="font-heading text-cream text-base mb-2">Planning an event?</h4>
            <p className="text-xs text-cream/50 mb-4">
              Tell us about it and we'll take care of the rest.
            </p>
            <Link to="/booking" className="btn-primary text-xs py-2.5 w-full justify-center">
              Book Now
            </Link>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-cream/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-cream/40">
          <p>© {new Date().getFullYear()} FoodsbyCJ. All rights reserved.</p>
          <p className="font-script text-base text-cream/40">A little spice, a lot of love</p>
        </div>
      </div>
    </footer>
  );
}
