'use client';

import React from 'react';
import Link from 'next/link';
import { Phone, Mail, MapPin, MessageSquare, ArrowUpRight } from 'lucide-react';
import Logo from './Logo';
import {
  GOOGLE_PLAY_URL,
  CONTACT_PHONE,
  CONTACT_PHONE_RAW,
  CONTACT_EMAIL,
  WHATSAPP_URL,
  SOCIAL_LINKS,
} from '@/lib/site';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-brand-navy text-white pt-16 pb-10 border-t border-slate-800 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 pb-12 border-b border-slate-800/80">
          {/* Col 1: Company Information & Logo (lg: 4 cols) */}
          <div className="lg:col-span-4 space-y-4">
            <Logo variant="dark" size="lg" />
            <p className="text-slate-300 text-sm leading-relaxed max-w-sm pt-2">
              GO-PARTNER delivers flexible, reliable freight and transport solutions. We connect
              shippers with verified carriers to move freight safely across key commercial and industrial routes.
            </p>

            <div className="pt-2 text-xs text-slate-400 space-y-1">
              <p className="font-semibold text-slate-300 uppercase tracking-wider text-[11px]">
                Registered Headquarters
              </p>
              <p>BEHRAM NAGAR, A.K. MARG, OPP. NATIONAL SCHOOL</p>
              <p>OLD BANDRA EAST, MUMBAI – 400051</p>
            </div>
          </div>

          {/* Col 2: Quick Links (lg: 2 cols) */}
          <div className="lg:col-span-2 space-y-3">
            <h3 className="text-xs font-bold text-white uppercase tracking-wider font-heading">
              Quick Links
            </h3>
            <ul className="space-y-2 text-sm text-slate-300">
              <li>
                <Link
                  href="/"
                  className="hover:text-brand-orange hover:translate-x-1 transition-all duration-200 inline-flex items-center gap-1"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  className="hover:text-brand-orange hover:translate-x-1 transition-all duration-200 inline-flex items-center gap-1"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  href="/services"
                  className="hover:text-brand-orange hover:translate-x-1 transition-all duration-200 inline-flex items-center gap-1"
                >
                  Services
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="hover:text-brand-orange hover:translate-x-1 transition-all duration-200 inline-flex items-center gap-1"
                >
                  Contact Us
                </Link>
              </li>
              <li>
                <Link
                  href="/privacy-policy"
                  className="hover:text-brand-orange hover:translate-x-1 transition-all duration-200 inline-flex items-center gap-1"
                >
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link
                  href="/terms-and-conditions"
                  className="hover:text-brand-orange hover:translate-x-1 transition-all duration-200 inline-flex items-center gap-1"
                >
                  Terms & Conditions
                </Link>
              </li>
              <li>
                <Link
                  href="/refund"
                  className="hover:text-brand-orange hover:translate-x-1 transition-all duration-200 inline-flex items-center gap-1"
                >
                  Cancellation & Refunds
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Contact Details (lg: 3 cols) */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="text-xs font-bold text-white uppercase tracking-wider font-heading">
              Contact & Support
            </h3>
            <ul className="space-y-2.5 text-sm text-slate-300">
              <li className="flex items-start gap-2.5">
                <Phone className="w-4 h-4 text-brand-orange mt-0.5 flex-shrink-0" />
                <div>
                  <span className="text-xs text-slate-400 block">Dispatch & Helpline</span>
                  <a
                    href={`tel:${CONTACT_PHONE_RAW}`}
                    className="hover:text-brand-orange font-medium text-white transition-colors"
                  >
                    {CONTACT_PHONE}
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="w-4 h-4 text-brand-orange mt-0.5 flex-shrink-0" />
                <div>
                  <span className="text-xs text-slate-400 block">Business & Support</span>
                  <a
                    href={`mailto:${CONTACT_EMAIL}`}
                    className="hover:text-brand-orange transition-colors"
                  >
                    {CONTACT_EMAIL}
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-2.5">
                <MessageSquare className="w-4 h-4 text-emerald-400 mt-0.5 flex-shrink-0" />
                <div>
                  <span className="text-xs text-slate-400 block">WhatsApp Direct Chat</span>
                  <a
                    href={WHATSAPP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-emerald-300 inline-flex items-center gap-1 font-medium transition-colors text-emerald-400"
                  >
                    <span>Connect on WhatsApp (+91 81697 24736)</span>
                    <ArrowUpRight className="w-3 h-3" />
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-brand-orange mt-0.5 flex-shrink-0" />
                <div>
                  <span className="text-xs text-slate-400 block">Registered Office</span>
                  <span className="text-white font-medium text-xs leading-snug block">
                    BEHRAM NAGAR, A.K. MARG, OPP. NATIONAL SCHOOL
                  </span>
                  <span className="text-xs text-slate-300 block">
                    OLD BANDRA EAST, MUMBAI – 400051
                  </span>
                </div>
              </li>
            </ul>
          </div>

          {/* Col 4: Download Our App & Social Media (lg: 3 cols) */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-xs font-bold text-white uppercase tracking-wider font-heading">
              Download Our App
            </h3>
            <p className="text-xs text-slate-300 leading-normal">
              This website is a guide. Booking, quotes, and trip tracking all happen in the GO-PARTNER Android app.
            </p>

            <div className="flex flex-col gap-2.5 pt-1">
              {/* Google Play Store Badge (Official URL commented out in lib/site.ts until launch) */}
              <a
                href={GOOGLE_PLAY_URL}
                {...(GOOGLE_PLAY_URL !== '#' ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                className="flex items-center gap-3 px-3.5 py-2 bg-slate-900/90 hover:bg-slate-800 border border-slate-700 rounded-md transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md w-full group"
                aria-label="Google Play (Coming Soon)"
                title="Official Android App (Coming Soon on Google Play)"
              >
                <svg width="20" height="20" className="w-5 h-5 flex-shrink-0" viewBox="0 0 24 24" fill="none">
                  <path
                    d="M3.6 1.8L13.8 12L3.6 22.2C3.3 22 3 21.6 3 21V3C3 2.4 3.3 2 3.6 1.8Z"
                    fill="#00E676"
                  />
                  <path
                    d="M17.2 8.6L13.8 12L17.2 15.4L21.3 13.1C22.2 12.6 22.2 11.4 21.3 10.9L17.2 8.6Z"
                    fill="#FFD600"
                  />
                  <path
                    d="M3.6 1.8L13.8 12L17.2 8.6L5.3 1.9C4.7 1.6 4.1 1.6 3.6 1.8Z"
                    fill="#00B0FF"
                  />
                  <path
                    d="M3.6 22.2L13.8 12L17.2 15.4L5.3 22.1C4.7 22.4 4.1 22.4 3.6 22.2Z"
                    fill="#FF3D00"
                  />
                </svg>
                <div className="text-left leading-none">
                  <span className="text-[10px] uppercase text-slate-400 block tracking-wider">
                    GET IT ON
                  </span>
                  <span className="text-xs font-semibold text-white tracking-wide group-hover:text-brand-orange transition-colors">
                    Google Play
                  </span>
                </div>
              </a>
            </div>

            {/* Social Media Links */}
            <div className="pt-2">
              <span className="text-xs text-slate-400 block mb-2 font-medium">Follow GO-PARTNER</span>
              <div className="flex items-center gap-2.5">
                {/* Instagram */}
                <a
                  href={SOCIAL_LINKS.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-8 h-8 rounded-md bg-slate-800 hover:bg-brand-orange flex items-center justify-center text-slate-300 hover:text-white transition-all duration-200 hover:-translate-y-1 hover:shadow-md"
                  aria-label="Instagram"
                >
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                  </svg>
                </a>

                {/* Facebook */}
                <a
                  href={SOCIAL_LINKS.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-8 h-8 rounded-md bg-slate-800 hover:bg-brand-orange flex items-center justify-center text-slate-300 hover:text-white transition-all duration-200 hover:-translate-y-1 hover:shadow-md"
                  aria-label="Facebook"
                >
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                    <path d="M9 8H6v4h3v12h5V12h3.642L18 8h-4V6.333C14 5.374 14.5 5 15.6 5H18V0h-3.808C10.597 0 9 1.583 9 4.615V8z" />
                  </svg>
                </a>

                {/* WhatsApp */}
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-8 h-8 rounded-md bg-slate-800 hover:bg-emerald-600 flex items-center justify-center text-slate-300 hover:text-white transition-all duration-200 hover:-translate-y-1 hover:shadow-md"
                  aria-label="WhatsApp"
                >
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                  </svg>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar: Copyright & Legal */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>
            &copy; {currentYear} GO-PARTNER. All rights reserved. Moving Business Forward.
          </p>

          <div className="flex items-center space-x-4 sm:space-x-6">
            <Link
              href="/privacy-policy"
              className="hover:text-white transition-colors"
            >
              Privacy Policy
            </Link>
            <span className="text-slate-700">|</span>
            <Link
              href="/terms-and-conditions"
              className="hover:text-white transition-colors"
            >
              Terms & Conditions
            </Link>
            <span className="text-slate-700">|</span>
            <Link
              href="/refund"
              className="hover:text-white transition-colors"
            >
              Cancellation & Refunds
            </Link>
            <span className="text-slate-700">|</span>
            <button
              type="button"
              onClick={() => {
                if (typeof window !== 'undefined') {
                  window.dispatchEvent(new CustomEvent('open_cookie_settings'));
                }
              }}
              className="hover:text-white transition-colors cursor-pointer text-xs"
            >
              Cookie Settings
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
