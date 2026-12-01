import Image from 'next/image';

const footerLinks = {
  quick: [
    { label: 'Home', href: '#home' },
    { label: 'About', href: '#about' },
    { label: 'Programs', href: '#programs' },
    { label: 'Transformations', href: '#transformations' },
  ],
  support: [
    { label: 'Contact Us', href: '#contact' },
    { label: 'FAQ', href: '#faq' },
    { label: 'Careers', href: '#careers' },
  ],
  social: [
    { label: 'Instagram', href: '#' },
    { label: 'Facebook', href: '#' },
    { label: 'Twitter', href: '#' },
  ],
};

export default function Footer() {
  return (
    <footer className="bg-primary-charcoal border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-3">
              <div className="relative w-10 h-10">
                <Image src="/logo.png" alt="Iron Pulse Fitness" fill className="object-contain" />
              </div>
              <div>
                <span className="text-base font-bold text-primary-white">IRON PULSE</span>
                <span className="block text-xs tracking-[0.15em] text-support-gray uppercase">Fitness</span>
              </div>
            </div>
            <p className="text-sm text-support-gray leading-relaxed">
              Transforming bodies and minds since 2018. Join the movement.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-semibold text-primary-white uppercase tracking-wider mb-4">
              Quick Links
            </h3>
            <ul className="space-y-3">
              {footerLinks.quick.map((link) => (
                <li key={link.label}>
                  <a href={link.href} className="text-sm text-support-gray hover:text-accent-metallic transition-colors">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="text-sm font-semibold text-primary-white uppercase tracking-wider mb-4">
              Support
            </h3>
            <ul className="space-y-3">
              {footerLinks.support.map((link) => (
                <li key={link.label}>
                  <a href={link.href} className="text-sm text-support-gray hover:text-accent-metallic transition-colors">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Social */}
          <div>
            <h3 className="text-sm font-semibold text-primary-white uppercase tracking-wider mb-4">
              Follow Us
            </h3>
            <ul className="space-y-3">
              {footerLinks.social.map((link) => (
                <li key={link.label}>
                  <a href={link.href} className="text-sm text-support-gray hover:text-accent-metallic transition-colors">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-support-gray">
            © 2024 Iron Pulse Fitness. All rights reserved.
          </p>
          <div className="flex gap-6">
            <a href="#" className="text-xs text-support-gray hover:text-primary-white transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="text-xs text-support-gray hover:text-primary-white transition-colors">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}