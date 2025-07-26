'use client'

import React from 'react';
import { motion } from 'framer-motion';
import { 
  Calculator, 
  Package, 
  BarChart3, 
  Bookmark 
} from 'lucide-react';
import { Language } from '../calculator/i18n';

interface TabNavigationProps {
  currentLanguage: Language;
  activeTab: string;
  onTabChange: (tab: string) => void;
}

const TabNavigation: React.FC<TabNavigationProps> = ({ 
  currentLanguage, 
  activeTab, 
  onTabChange 
}) => {
  const tabs = {
    th: [
      { 
        id: 'single-product', 
        icon: Calculator, 
        label: 'สินค้าเดี่ยว',
        description: 'คำนวณกำไรสินค้าหนึ่งรายการ'
      },
      { 
        id: 'bulk-calculate', 
        icon: Package, 
        label: 'คำนวณจำนวนมาก',
        description: 'คำนวณหลายสินค้าพร้อมกัน'
      },
      { 
        id: 'compare-platforms', 
        icon: BarChart3, 
        label: 'เปรียบเทียบแพลตฟอร์ม',
        description: 'เปรียบเทียบผลกำไรแต่ละแพลตฟอร์ม'
      },
      { 
        id: 'my-saves', 
        icon: Bookmark, 
        label: 'บันทึกของฉัน',
        description: 'การคำนวณที่บันทึกไว้'
      }
    ],
    en: [
      { 
        id: 'single-product', 
        icon: Calculator, 
        label: 'Single Product',
        description: 'Calculate profit for one item'
      },
      { 
        id: 'bulk-calculate', 
        icon: Package, 
        label: 'Bulk Calculate',
        description: 'Calculate multiple products'
      },
      { 
        id: 'compare-platforms', 
        icon: BarChart3, 
        label: 'Compare Platforms',
        description: 'Compare profit across platforms'
      },
      { 
        id: 'my-saves', 
        icon: Bookmark, 
        label: 'My Saves',
        description: 'Saved calculations'
      }
    ]
  };

  const currentTabs = tabs[currentLanguage];

  return (
    <div className="border-b border-gray-200 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Desktop Tab Navigation */}
        <div className="hidden md:flex space-x-1 overflow-x-auto">
          {currentTabs.map((tab, index) => (
            <motion.button
              key={tab.id}
              onClick={() => onTabChange(tab.id)}
              className={`relative flex items-center gap-2 px-6 py-4 font-medium text-sm transition-all whitespace-nowrap ${
                activeTab === tab.id
                  ? 'text-blue-600 border-b-2 border-blue-600'
                  : 'text-gray-600 hover:text-gray-900 border-b-2 border-transparent hover:border-gray-300'
              }`}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <tab.icon className="w-4 h-4" />
              <span>{tab.label}</span>
              
              {/* Active indicator */}
              {activeTab === tab.id && (
                <motion.div
                  className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-600"
                  layoutId="activeTab"
                  initial={false}
                  transition={{ type: "spring", stiffness: 500, damping: 30 }}
                />
              )}
            </motion.button>
          ))}
        </div>

        {/* Mobile Tab Navigation - Scrollable */}
        <div className="md:hidden flex space-x-1 overflow-x-auto scrollbar-hide py-2">
          {currentTabs.map((tab, index) => (
            <motion.button
              key={tab.id}
              onClick={() => onTabChange(tab.id)}
              className={`flex flex-col items-center gap-1 px-4 py-3 rounded-lg font-medium text-xs transition-all whitespace-nowrap min-w-0 ${
                activeTab === tab.id
                  ? 'bg-blue-50 text-blue-600 border border-blue-200'
                  : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
              }`}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <tab.icon className="w-4 h-4" />
              <span className="text-center leading-tight">{tab.label}</span>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Tab Description */}
      <motion.div 
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-4"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        key={activeTab}
      >
        <p className="text-sm text-gray-600">
          {currentTabs.find(tab => tab.id === activeTab)?.description}
        </p>
      </motion.div>
    </div>
  );
};

export default TabNavigation;