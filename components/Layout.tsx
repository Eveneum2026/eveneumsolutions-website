import React, { useState, useEffect } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { Menu, X, Linkedin, MapPin, Mail, Phone, MessageCircle } from 'lucide-react';
import Logo from './Logo';

interface LayoutProps {
  children: React.ReactNode;
}

const navItems = [
  { label: 'Home', path: '/' },
  { label: 'About', path: '/about' },
  { label: 'Services', path: '/services' },
  { label: 'For Companies', path: '/companies' },
  { label: 'For Candidates', path: '/candidates' },
  { label: 'Contact', path: '/contact' },
];

const Layout: React.FC<LayoutProps> = ({ children }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  // Candidates page originally had a white background hero, which conflicts with transparent header
  // We assume all pages now have a dark hero for consistency, or we handle the exception.
  // Based on updates, we are standardizing on Dark Hero sections.
  const isDarkHeroPage = true; 

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Determine logo and text color based on scroll state
  // If at top (transparent bg): White text
  // If scrolled (white bg): Dark text
  const isTransparent = !isScrolled && isDarkHeroPage;
  const textColorClass = isTransparent ? 'text-white' : 'text-corporate-900';
  const navLinkClass = (isActive: boolean) => 
    `text-sm font-medium tracking-wide transition-colors duration-200 ${
      isActive 
        ? 'text-accent' 
        : isTransparent 
          ? 'text-corporate-100 hover:text-white' 
          : 'text-corporate-500 hover:text-corporate-900'
    }`;

  return (
    <div className="flex flex-col min-h-screen bg-corporate-50 text-corporate-900 selection:bg-accent selection:text-white">
      {/* Navigation */}
      <header
        className={`fixed w-full z-50 transition-all duration-300 ${
          isScrolled ? 'bg-white/95 backdrop-blur-md shadow-sm py-4' : 'bg-transparent py-6'
        }`}
      >
        <div className="container mx-auto px-6 flex justify-between items-center">
          <Link to="/" className="hover:opacity-90 transition-opacity">
             {/* Pass light prop if we are on a dark background (transparent header at top) */}
             <Logo light={isTransparent} />
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex space-x-8">
            {navItems.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                className={({ isActive }) => navLinkClass(isActive)}
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          {/* Mobile Menu Button */}
          <button
            className={textColorClass}
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={24} className="text-corporate-900" /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu Overlay */}
        {isMobileMenuOpen && (
          <div className="absolute top-full left-0 w-full bg-white shadow-lg py-8 px-6 flex flex-col space-y-4 md:hidden border-t border-gray-100 animate-in slide-in-from-top-5 duration-200">
            {navItems.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                onClick={() => setIsMobileMenuOpen(false)}
                className={({ isActive }) =>
                  `text-lg font-medium ${
                    isActive ? 'text-accent' : 'text-corporate-900'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-grow pt-0">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-corporate-900 text-white pt-20 pb-10">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
            <div className="col-span-1 md:col-span-2">
              <Link to="/" className="mb-6 block">
                <Logo light />
              </Link>
              <p className="text-corporate-500 max-w-md leading-relaxed mb-8">
                A specialized recruitment partner for companies that value precision, reliability, and long-term fit. We move beyond volume hiring to build stable, high-performing teams.
              </p>
              <div className="flex space-x-4">
                <a href="https://www.linkedin.com/company/theeveneum/" target="_blank" rel="noreferrer" className="text-corporate-500 hover:text-white transition-colors">
                  <Linkedin size={20} />
                </a>
              </div>
            </div>

            <div>
              <h4 className="text-lg font-serif font-semibold mb-6">Quick Links</h4>
              <ul className="space-y-4">
                <li><Link to="/about" className="text-corporate-500 hover:text-accent transition-colors">About Us</Link></li>
                <li><Link to="/services" className="text-corporate-500 hover:text-accent transition-colors">Services</Link></li>
                <li><Link to="/companies" className="text-corporate-500 hover:text-accent transition-colors">For Companies</Link></li>
                <li><Link to="/candidates" className="text-corporate-500 hover:text-accent transition-colors">For Candidates</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="text-lg font-serif font-semibold mb-6">Contact</h4>
              <ul className="space-y-4">
                <li className="flex items-start text-corporate-500">
                  <MapPin size={18} className="mr-3 mt-1 flex-shrink-0" />
                  <span>Ahmedabad, India</span>
                </li>
                <li className="flex items-center text-corporate-500">
                  <Mail size={18} className="mr-3 flex-shrink-0" />
                  <a href="mailto:info@eveneum.com" className="hover:text-white">info@eveneum.com</a>
                </li>
                <li className="flex items-center text-corporate-500">
                  <Phone size={18} className="mr-3 flex-shrink-0" />
                  <a href="tel:+919712121188" className="hover:text-white">+91 97-1212-1188</a>
                </li>
                <li className="flex items-center text-corporate-500">
                  <MessageCircle size={18} className="mr-3 flex-shrink-0" />
                  <a href="https://wa.me/919712121188" target="_blank" rel="noopener noreferrer" className="hover:text-white">WhatsApp Us</a>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-corporate-800 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-corporate-500">
            <p>&copy; {new Date().getFullYear()} Eveneum Solutions Private Limited. All rights reserved.</p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <Link to="#" className="hover:text-white">Privacy Policy</Link>
              <Link to="#" className="hover:text-white">Terms of Service</Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Layout;