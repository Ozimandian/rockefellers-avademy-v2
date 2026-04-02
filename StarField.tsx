import { useState } from 'react';
import { Menu, X } from 'lucide-react';

interface NavigationProps {
  currentPage: string;
  onNavigate: (page: string) => void;
}

const navItems = [
  { id: 'home', label: 'Главная' },
  { id: 'courses', label: 'Курсы' },
  { id: 'glossary', label: 'Библиарий' },
  { id: 'tips', label: 'Советы' },
  { id: 'scripts', label: 'Скрипты' },
  { id: 'objections', label: 'Возражения' },
];

export default function Navigation({ currentPage, onNavigate }: NavigationProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-black/90 backdrop-blur-sm border-b border-[#ff0033]/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div 
            className="flex items-center space-x-3 cursor-pointer"
            onClick={() => onNavigate('home')}
          >
            <div className="w-10 h-10 border-2 border-[#ff0033] flex items-center justify-center relative overflow-hidden">
              <span 
                className="text-[#ff0033] text-xl font-bold"
                style={{ fontFamily: 'Orbitron, sans-serif' }}
              >
                R
              </span>
              <div className="absolute inset-0 bg-[#ff0033]/10" />
            </div>
            <div className="hidden sm:block">
              <span 
                className="text-white text-sm tracking-[0.2em]"
                style={{ fontFamily: 'Orbitron, sans-serif' }}
              >
                ROCKEFELLERS
              </span>
              <span 
                className="block text-[#ff0033] text-xs tracking-[0.15em]"
                style={{ fontFamily: 'Rajdhani, sans-serif' }}
              >
                ACADEMY
              </span>
            </div>
          </div>
          
          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => onNavigate(item.id)}
                className={`nav-link ${currentPage === item.id ? 'active' : ''}`}
              >
                {item.label}
              </button>
            ))}
          </div>
          
          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-white p-2"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>
      
      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-black/95 border-t border-[#ff0033]/30">
          <div className="px-4 py-4 space-y-2">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  onNavigate(item.id);
                  setIsMobileMenuOpen(false);
                }}
                className={`block w-full text-left py-3 px-4 text-sm tracking-[0.15em] transition-colors ${
                  currentPage === item.id 
                    ? 'text-[#ff0033] bg-[#ff0033]/10' 
                    : 'text-white/70 hover:text-[#ff0033] hover:bg-[#ff0033]/5'
                }`}
                style={{ fontFamily: 'Orbitron, sans-serif' }}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
}
