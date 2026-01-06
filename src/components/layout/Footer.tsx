import { Link } from 'react-router-dom';
import {
  Sparkles,
  Facebook,
  Twitter,
  Instagram,
  Linkedin,
  Youtube,
  Mail,
  MapPin,
  ArrowRight,
} from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const footerLinks = {
    platform: [
      { label: 'Browse Gigs', href: '/gigs' },
      { label: 'Find Tasks', href: '/tasks' },
      { label: 'Become a Tutor', href: '/register?role=tutor' },
      { label: 'How It Works', href: '/#how-it-works' },
      { label: 'Pricing', href: '/pricing' },
    ],
    categories: [
      { label: 'Mathematics', href: '/gigs?category=mathematics' },
      { label: 'Programming', href: '/gigs?category=programming' },
      { label: 'Science', href: '/gigs?category=science' },
      { label: 'Languages', href: '/gigs?category=languages' },
      { label: 'Business', href: '/gigs?category=business' },
    ],
    support: [
      { label: 'Help Center', href: '/help' },
      { label: 'Safety Center', href: '/safety' },
      { label: 'Community Guidelines', href: '/guidelines' },
      { label: 'Contact Us', href: '/contact' },
      { label: 'FAQs', href: '/faqs' },
    ],
    company: [
      { label: 'About Us', href: '/about' },
      { label: 'Careers', href: '/careers' },
      { label: 'Press', href: '/press' },
      { label: 'Blog', href: '/blog' },
      { label: 'Partners', href: '/partners' },
    ],
  };

  const socialLinks = [
    { icon: Facebook, href: 'https://facebook.com', label: 'Facebook' },
    { icon: Twitter, href: 'https://twitter.com', label: 'Twitter' },
    { icon: Instagram, href: 'https://instagram.com', label: 'Instagram' },
    { icon: Linkedin, href: 'https://linkedin.com', label: 'LinkedIn' },
    { icon: Youtube, href: 'https://youtube.com', label: 'YouTube' },
  ];

  return (
    <footer className="footer">
      <div className="container-custom">
        {/* Newsletter Section */}
        <div className="relative overflow-hidden rounded-3xl mb-16">
          {/* Animated Gradient Background */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#1e2f97] via-[#7c3aed] to-[#1aa7ec] bg-[length:200%_200%] animate-gradient" />

          {/* Glass Overlay */}
          <div className="absolute inset-0 bg-black/10 backdrop-blur-[1px]" />

          {/* Grid Pattern */}
          <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.03)_1px,transparent_1px)] bg-[size:32px_32px]" />

          {/* Content */}
          <div className="relative z-10 p-8 md:p-12 lg:p-16">
            <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
              {/* Left Side */}
              <div className="text-center lg:text-left max-w-lg">
                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 border border-white/20 mb-4">
                  <Mail className="w-4 h-4 text-cyan-300" />
                  <span className="text-xs font-semibold text-white/90 uppercase tracking-wider">Newsletter</span>
                </div>
                <h3 className="text-3xl md:text-4xl font-bold text-white mb-3">
                  Stay in the Loop
                </h3>
                <p className="text-white/70 text-lg">
                  Get the latest updates, learning tips, and exclusive offers delivered to your inbox.
                </p>
              </div>

              {/* Right Side - Form */}
              <div className="w-full lg:w-auto">
                <div className="flex flex-col sm:flex-row gap-3">
                  <div className="relative flex-1 sm:min-w-[300px]">
                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/40" />
                    <input
                      type="email"
                      placeholder="Enter your email address"
                      className="w-full pl-12 pr-5 py-4 rounded-xl bg-white/10 border border-white/20 text-white placeholder-white/50 focus:outline-none focus:bg-white/15 focus:border-white/40 transition-all duration-300"
                    />
                  </div>
                  <button className="group relative px-8 py-4 bg-white text-primary font-bold rounded-xl overflow-hidden transition-all duration-300 hover:shadow-xl hover:shadow-white/20 hover:scale-[1.02]">
                    <span className="relative z-10 flex items-center justify-center gap-2">
                      Subscribe
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </span>
                    <div className="absolute inset-0 bg-gradient-to-r from-cyan-100 to-purple-100 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </button>
                </div>
                <p className="text-white/50 text-sm mt-3 text-center sm:text-left">
                  Join 50,000+ learners. No spam, unsubscribe anytime.
                </p>
              </div>
            </div>
          </div>

          {/* Decorative Elements */}
          <div className="absolute top-0 right-0 w-80 h-80 bg-cyan-400/20 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/4" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-purple-500/20 rounded-full blur-[80px] translate-y-1/2 -translate-x-1/4" />

          {/* Floating Icons */}
          <div className="absolute top-8 right-8 p-2 rounded-lg bg-white/10 backdrop-blur-sm hidden md:block animate-float">
            <Sparkles className="w-5 h-5 text-yellow-300" />
          </div>
          <div className="absolute bottom-8 left-8 p-2 rounded-lg bg-white/10 backdrop-blur-sm hidden md:block animate-float-delayed">
            <Mail className="w-5 h-5 text-cyan-300" />
          </div>
        </div>

        {/* Main Footer Content */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 mb-12">
          {/* Brand Column */}
          <div className="col-span-2 md:col-span-3 lg:col-span-2">
            <Link to="/" className="flex items-center gap-3 mb-6 group">
              <div className="relative">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[var(--gradient-start)] via-[var(--gradient-mid)] to-[var(--gradient-end)] flex items-center justify-center shadow-lg">
                  <Sparkles className="w-6 h-6 text-white" />
                </div>
              </div>
              <span className="text-2xl font-bold">
                <span className="gradient-text">Study</span>
                <span className="text-foreground">Gigs</span>
              </span>
            </Link>
            <p className="text-muted-foreground mb-6 max-w-sm">
              The leading academic help marketplace connecting students with
              expert tutors worldwide. Get the help you need, when you need it.
            </p>

            {/* Contact Info */}
            <div className="space-y-3">
              <a
                href="mailto:support@studygigs.com"
                className="flex items-center gap-3 text-muted-foreground hover:text-foreground transition-colors"
              >
                <Mail className="w-5 h-5" />
                support@studygigs.com
              </a>
              <div className="flex items-center gap-3 text-muted-foreground">
                <MapPin className="w-5 h-5" />
                San Francisco, CA
              </div>
            </div>
          </div>

          {/* Platform Links */}
          <div>
            <h4 className="font-bold text-foreground mb-4">Platform</h4>
            <ul className="space-y-3">
              {footerLinks.platform.map((link) => (
                <li key={link.label}>
                  <Link to={link.href} className="footer-link">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Categories Links */}
          <div>
            <h4 className="font-bold text-foreground mb-4">Categories</h4>
            <ul className="space-y-3">
              {footerLinks.categories.map((link) => (
                <li key={link.label}>
                  <Link to={link.href} className="footer-link">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Support Links */}
          <div>
            <h4 className="font-bold text-foreground mb-4">Support</h4>
            <ul className="space-y-3">
              {footerLinks.support.map((link) => (
                <li key={link.label}>
                  <Link to={link.href} className="footer-link">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company Links */}
          <div>
            <h4 className="font-bold text-foreground mb-4">Company</h4>
            <ul className="space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.label}>
                  <Link to={link.href} className="footer-link">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-border">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            {/* Copyright */}
            <p className="text-sm text-muted-foreground text-center md:text-left">
              &copy; {currentYear} StudyGigs. All rights reserved.
            </p>

            {/* Social Links */}
            <div className="flex items-center gap-2">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 rounded-xl bg-muted hover:bg-primary hover:text-white transition-all duration-300 hover:scale-110"
                  aria-label={social.label}
                >
                  <social.icon className="w-5 h-5" />
                </a>
              ))}
            </div>

            {/* Legal Links */}
            <div className="flex items-center gap-6 text-sm">
              <Link
                to="/privacy"
                className="text-muted-foreground hover:text-foreground transition-colors"
              >
                Privacy Policy
              </Link>
              <Link
                to="/terms"
                className="text-muted-foreground hover:text-foreground transition-colors"
              >
                Terms of Service
              </Link>
              <Link
                to="/cookies"
                className="text-muted-foreground hover:text-foreground transition-colors"
              >
                Cookies
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
