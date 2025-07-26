'use client'

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Calculator, 
  BookOpen, 
  Wrench, 
  GraduationCap, 
  User,
  Menu,
  X
} from 'lucide-react';
import { Language } from '../calculator/i18n';

interface MainHeaderProps {
  currentLanguage: Language;
  onLanguageChange: (language: Language) => void;
}

const MainHeader: React.FC<MainHeaderProps> = ({ currentLanguage, onLanguageChange }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navigationItems = {
    th: [
      { icon: Calculator, label: 'คำนวณกำไร', href: '/', active: true },
      { icon: BookOpen, label: 'คู่มือแพลตฟอร์ม', href: '/guides' },
      { icon: Wrench, label: 'เครื่องมือ', href: '/tools' },
      { icon: GraduationCap, label: 'ทรัพยากร', href: '/resources' },
      { icon: User, label: 'บัญชี', href: '/account' }
    ],
    en: [
      { icon: Calculator, label: 'Calculator', href: '/', active: true },
      { icon: BookOpen, label: 'Platform Guides', href: '/guides' },
      { icon: Wrench, label: 'Tools', href: '/tools' },
      { icon: GraduationCap, label: 'Resources', href: '/resources' },
      { icon: User, label: 'Account', href: '/account' }
    ]
  };

  const currentItems = navigationItems[currentLanguage];

  return (
    <motion.header 
      className="bg-white shadow-lg border-b border-gray-200 sticky top-0 z-50"
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <motion.div 
            className="flex items-center gap-3"
            whileHover={{ scale: 1.05 }}
            transition={{ type: "spring", stiffness: 300 }}
          >
            <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center">
              <Calculator className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-gray-900">
                {currentLanguage === 'th' ? 'คำนวณกำไร' : 'Profit Calculator'}
              </h1>
              <p className="text-xs text-gray-500">
                {currentLanguage === 'th' ? 'อีคอมเมิร์ซ' : 'E-commerce'}
              </p>
            </div>
          </motion.div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-1">
            {currentItems.map((item, index) => (
              <motion.a
                key={item.href}
                href={item.href}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-all ${
                  item.active 
                    ? 'bg-blue-50 text-blue-700 border border-blue-200' 
                    : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                }`}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 + 0.3 }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <item.icon className="w-4 h-4" />
                <span className="text-sm">{item.label}</span>
              </motion.a>
            ))}
          </nav>

          {/* Language Switcher & Mobile Menu */}
          <div className="flex items-center gap-4">
            {/* Language Toggle */}
            <motion.div 
              className="flex items-center bg-gray-100 rounded-lg p-1"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.8 }}
            >
              <button
                onClick={() => onLanguageChange('th')}
                className={`flex items-center gap-1 px-3 py-1.5 rounded-md text-sm font-medium transition-all ${
                  currentLanguage === 'th'
                    ? 'bg-white text-gray-900 shadow-sm'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                🇹🇭 TH
              </button>
              <button
                onClick={() => onLanguageChange('en')}
                className={`flex items-center gap-1 px-3 py-1.5 rounded-md text-sm font-medium transition-all ${
                  currentLanguage === 'en'
                    ? 'bg-white text-gray-900 shadow-sm'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                🇺🇸 EN
              </button>
            </motion.div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden p-2 rounded-lg text-gray-600 hover:text-gray-900 hover:bg-gray-50"
            >
              {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <motion.div
            className="md:hidden py-4 border-t border-gray-200"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
          >
            <nav className="space-y-2">
              {currentItems.map((item, index) => (
                <motion.a
                  key={item.href}
                  href={item.href}
                  className={`flex items-center gap-3 px-4 py-3 rounded-lg font-medium transition-all ${
                    item.active 
                      ? 'bg-blue-50 text-blue-700 border border-blue-200' 
                      : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                  }`}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  <item.icon className="w-5 h-5" />
                  <span>{item.label}</span>
                </motion.a>
              ))}
            </nav>
          </motion.div>
        )}
      </div>
    </motion.header>
  );
};

export default MainHeader;