'use client'

import React from 'react';
import { motion } from 'framer-motion';
import { ChevronRight, Home } from 'lucide-react';
import { Language } from '../calculator/i18n';

interface BreadcrumbItem {
  label: string;
  href?: string;
  active?: boolean;
}

interface BreadcrumbProps {
  currentLanguage: Language;
  items: BreadcrumbItem[];
}

const Breadcrumb: React.FC<BreadcrumbProps> = ({ currentLanguage, items }) => {
  const homeLabel = currentLanguage === 'th' ? 'หน้าหลัก' : 'Home';

  return (
    <motion.nav
      className="bg-white border-b border-gray-100 py-3"
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ol className="flex items-center space-x-2 text-sm">
          {/* Home breadcrumb */}
          <motion.li
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
          >
            <a
              href="/"
              className="flex items-center gap-1 text-gray-500 hover:text-gray-900 transition-colors"
            >
              <Home className="w-4 h-4" />
              <span>{homeLabel}</span>
            </a>
          </motion.li>

          {/* Dynamic breadcrumb items */}
          {items.map((item, index) => (
            <React.Fragment key={index}>
              <motion.li
                className="flex items-center"
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: (index + 2) * 0.1 }}
              >
                <ChevronRight className="w-4 h-4 text-gray-400 mx-1" />
                {item.href && !item.active ? (
                  <motion.a
                    href={item.href}
                    className="text-gray-500 hover:text-gray-900 transition-colors"
                    whileHover={{ scale: 1.02 }}
                  >
                    {item.label}
                  </motion.a>
                ) : (
                  <span className={`${
                    item.active 
                      ? 'text-blue-600 font-medium' 
                      : 'text-gray-900'
                  }`}>
                    {item.label}
                  </span>
                )}
              </motion.li>
            </React.Fragment>
          ))}
        </ol>

        {/* Mobile breadcrumb - simplified */}
        <div className="md:hidden mt-2">
          <motion.div
            className="flex items-center justify-between"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            <div className="text-xs text-gray-500">
              {currentLanguage === 'th' ? 'ปัจจุบัน:' : 'Current:'}
            </div>
            <div className="text-sm font-medium text-gray-900">
              {items[items.length - 1]?.label || homeLabel}
            </div>
          </motion.div>
        </div>
      </div>
    </motion.nav>
  );
};

export default Breadcrumb;