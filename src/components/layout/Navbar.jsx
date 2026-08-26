import React from 'react';
import Container from '../ui/Container';
import { navigation } from '@/data/navigation';
import { Menu, X } from 'lucide-react';
import CTAButton from '../ui/CTAButton';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = React.useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false);

  React.useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  React.useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [isMobileMenuOpen]);

  const handleNavClick = () => {
    setIsMobileMenuOpen(false);
  };

  return (
    <>
      <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isMobileMenuOpen
          ? 'bg-ink-900 shadow-md py-3'
          : isScrolled
            ? 'bg-ink-900/95 backdrop-blur-md shadow-md py-3'
            : 'bg-transparent py-5'
      }`}
      >
        <Container>
          <div className="flex items-center justify-between">
            <a href="#" className="flex items-center gap-2 group">
              <div className="w-10 h-10 bg-brand-600 rounded-lg flex items-center justify-center group-hover:rotate-12 transition-transform duration-300">
                <span className="text-white font-bold text-xl">C</span>
              </div>
              <span className={`font-bold text-xl tracking-tight ${isMobileMenuOpen || isScrolled ? 'text-white' : 'text-white'}`}>
                ConstructClean
              </span>
            </a>

            <div className="hidden lg:flex items-center gap-8">
              {navigation.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  className={`text-sm font-medium transition-colors hover:text-brand-500 ${
                    isScrolled ? 'text-white' : 'text-white/90'
                  }`}
                >
                  {item.name}
                </a>
              ))}
              <CTAButton href="#quote" size="sm" className="!py-2 !px-5">
                Request a Quote
              </CTAButton>
            </div>

            <button
              className="lg:hidden p-2 rounded-lg text-white"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-label="Toggle Menu"
            >
              {isMobileMenuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </Container>
      </nav>

      {/* Backdrop */}
      <div
        className={`fixed inset-0 z-40 bg-black/50 transition-opacity duration-300 lg:hidden ${
          isMobileMenuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
        onClick={() => setIsMobileMenuOpen(false)}
      />

      {/* Mobile Menu - slides from right */}
      <div
        className={`fixed top-0 right-0 z-50 h-full w-full bg-ink-900 shadow-2xl transition-transform duration-300 ease-in-out lg:hidden ${
          isMobileMenuOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="flex flex-col h-full">
          <div className="flex items-center justify-between p-6 pb-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-brand-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">C</span>
              </div>
              <span className="font-bold text-lg text-white tracking-tight">ConstructClean</span>
            </div>
            <button
              className="p-2 rounded-lg text-white hover:bg-ink-800 transition-colors"
              onClick={() => setIsMobileMenuOpen(false)}
              aria-label="Close Menu"
            >
              <X />
            </button>
          </div>

          <div className="flex flex-col px-6 gap-0.5 flex-1">
            {navigation.map((item) => (
              <a
                key={item.name}
                href={item.href}
                onClick={handleNavClick}
                className="text-lg font-medium text-white/80 hover:text-white py-2 transition-colors"
              >
                {item.name}
              </a>
            ))}
          </div>

          <div className="p-6 pt-4">
            <CTAButton
              onClick={handleNavClick}
              className="w-full py-3 text-base"
              href="#quote"
            >
              Request a Quote
            </CTAButton>
          </div>
        </div>
      </div>
    </>
  );
};

export default Navbar;
