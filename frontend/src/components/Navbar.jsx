import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Pricing', path: '#pricing' },
    { name: 'Terms', path: '/terms' },
    { name: 'Privacy', path: '/privacy' },
  ];

  const handleNavClick = (path) => {
    if (path.startsWith('#')) {
      if (location.pathname !== '/') {
        window.location.href = '/' + path;
      } else {
        const element = document.querySelector(path);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }
      setIsOpen(false);
    }
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-xl border-b border-slate-200/50 h-16 flex items-center" data-testid="navbar">
      <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-7xl flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center space-x-2" data-testid="logo-link">
          <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
            <span className="text-white font-bold text-xl">Z</span>
          </div>
          <span className="text-xl font-heading font-bold text-slate-900">ZoomRental Pro</span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center space-x-8">
          {navLinks.map((link) => (
            link.path.startsWith('#') ? (
              <button
                key={link.name}
                onClick={() => handleNavClick(link.path)}
                className="text-slate-600 hover:text-primary font-medium transition-colors"
                data-testid={`nav-${link.name.toLowerCase()}`}
              >
                {link.name}
              </button>
            ) : (
              <Link
                key={link.name}
                to={link.path}
                className="text-slate-600 hover:text-primary font-medium transition-colors"
                data-testid={`nav-${link.name.toLowerCase()}`}
              >
                {link.name}
              </Link>
            )
          ))}
          <button
            onClick={() => console.log('Rent clicked')}
            className="rounded-full bg-primary text-white font-medium px-6 py-2.5 hover:bg-primary/90 shadow-lg shadow-blue-500/25 transition-all active:scale-95"
            data-testid="rent-now-btn"
          >
            Rent Now
          </button>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden p-2 text-slate-600"
          data-testid="mobile-menu-toggle"
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-16 left-0 right-0 bg-white border-b border-slate-200 md:hidden"
            data-testid="mobile-menu"
          >
            <div className="container mx-auto px-4 py-4 flex flex-col space-y-4">
              {navLinks.map((link) => (
                link.path.startsWith('#') ? (
                  <button
                    key={link.name}
                    onClick={() => handleNavClick(link.path)}
                    className="text-slate-600 hover:text-primary font-medium text-left"
                    data-testid={`mobile-nav-${link.name.toLowerCase()}`}
                  >
                    {link.name}
                  </button>
                ) : (
                  <Link
                    key={link.name}
                    to={link.path}
                    onClick={() => setIsOpen(false)}
                    className="text-slate-600 hover:text-primary font-medium"
                    data-testid={`mobile-nav-${link.name.toLowerCase()}`}
                  >
                    {link.name}
                  </Link>
                )
              ))}
              <button
                onClick={() => {
                  console.log('Rent clicked');
                  setIsOpen(false);
                }}
                className="rounded-full bg-primary text-white font-medium px-6 py-2.5 hover:bg-primary/90 shadow-lg shadow-blue-500/25 transition-all active:scale-95"
                data-testid="mobile-rent-now-btn"
              >
                Rent Now
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};