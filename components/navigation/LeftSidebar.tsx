'use client'

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  BarChart3, 
  TrendingUp, 
  Package, 
  Bookmark, 
  Settings,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';
import { Language } from '../calculator/i18n';

interface LeftSidebarProps {
  currentLanguage: Language;
  activeSection?: string;
  onSectionChange?: (section: string) => void;
}

const LeftSidebar: React.FC<LeftSidebarProps> = ({ 
  currentLanguage, 
  activeSection = 'quick-calculator',
  onSectionChange 
}) => {
  const [isCollapsed, setIsCollapsed] = useState(false);

  const sidebarItems = {
    th: [
      { 
        id: 'quick-calculator',
        icon: BarChart3, 
        label: 'คำนวณด่วน',
        description: 'คำนวณกำไรพื้นฐาน'
      },
      { 
        id: 'platform-comparison',
        icon: TrendingUp, 
        label: 'เปรียบเทียบแพลตฟอร์ม',
        description: 'เปรียบเทียบ Shopee, Lazada, TikTok'
      },
      { 
        id: 'bulk-analysis',
        icon: Package, 
        label: 'วิเคราะห์จำนวนมาก',
        description: 'คำนวณหลายสินค้าพร้อมกัน'
      },
      { 
        id: 'saved-calculations',
        icon: Bookmark, 
        label: 'การคำนวณที่บันทึก',
        description: 'ประวัติการคำนวณ'
      },
      { 
        id: 'settings',
        icon: Settings, 
        label: 'ตั้งค่า',
        description: 'ปรับแต่งเครื่องมือ'
      }
    ],
    en: [
      { 
        id: 'quick-calculator',
        icon: BarChart3, 
        label: 'Quick Calculator',
        description: 'Basic profit calculation'
      },
      { 
        id: 'platform-comparison',
        icon: TrendingUp, 
        label: 'Platform Comparison',
        description: 'Compare Shopee, Lazada, TikTok'
      },
      { 
        id: 'bulk-analysis',
        icon: Package, 
        label: 'Bulk Analysis',
        description: 'Calculate multiple products'
      },
      { 
        id: 'saved-calculations',
        icon: Bookmark, 
        label: 'Saved Calculations',
        description: 'Calculation history'
      },
      { 
        id: 'settings',
        icon: Settings, 
        label: 'Settings',
        description: 'Customize tools'
      }
    ]
  };

  const currentItems = sidebarItems[currentLanguage];

  const sidebarVariants = {
    expanded: { width: 280 },
    collapsed: { width: 80 }
  };

  const itemVariants = {
    expanded: { opacity: 1, x: 0 },
    collapsed: { opacity: 0, x: -20 }
  };

  return (
    <motion.aside
      className="bg-white border-r border-gray-200 h-screen sticky top-0 flex flex-col shadow-sm"
      variants={sidebarVariants}
      animate={isCollapsed ? 'collapsed' : 'expanded'}
      transition={{ duration: 0.3, ease: "easeInOut" }}
    >
      {/* Sidebar Header */}
      <div className="p-4 border-b border-gray-100 flex items-center justify-between">
        <AnimatePresence>
          {!isCollapsed && (
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.2 }}
            >
              <h2 className="font-semibold text-gray-900">
                {currentLanguage === 'th' ? 'เมนูหลัก' : 'Main Menu'}
              </h2>
              <p className="text-xs text-gray-600">
                {currentLanguage === 'th' ? 'เครื่องมือคำนวณ' : 'Calculator Tools'}
              </p>
            </motion.div>
          )}
        </AnimatePresence>
        
        <motion.button
          onClick={() => setIsCollapsed(!isCollapsed)}
          className="p-1.5 rounded-lg text-gray-500 hover:text-gray-700 hover:bg-gray-100 transition-colors"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
        >
          {isCollapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
        </motion.button>
      </div>

      {/* Navigation Items */}
      <nav className="flex-1 p-4 space-y-2">
        {currentItems.map((item, index) => (
          <motion.button
            key={item.id}
            onClick={() => onSectionChange?.(item.id)}
            className={`w-full flex items-center gap-3 p-3 rounded-xl font-medium transition-all text-left ${
              activeSection === item.id
                ? 'bg-blue-50 text-blue-700 border border-blue-200 shadow-sm'
                : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
            }`}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 + 0.2 }}
            whileHover={{ scale: 1.02, x: 4 }}
            whileTap={{ scale: 0.98 }}
          >
            <div className={`p-2 rounded-lg ${
              activeSection === item.id ? 'bg-blue-100' : 'bg-gray-100'
            }`}>
              <item.icon className="w-4 h-4" />
            </div>
            
            <AnimatePresence>
              {!isCollapsed && (
                <motion.div
                  variants={itemVariants}
                  animate="expanded"
                  exit="collapsed"
                  transition={{ duration: 0.2 }}
                  className="flex-1 min-w-0"
                >
                  <div className="font-medium text-sm">{item.label}</div>
                  <div className="text-xs text-gray-500 truncate">{item.description}</div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.button>
        ))}
      </nav>

      {/* Sidebar Footer */}
      <div className="p-4 border-t border-gray-100">
        <AnimatePresence>
          {!isCollapsed && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              transition={{ duration: 0.2 }}
              className="text-center"
            >
              <div className="text-xs text-gray-500 mb-2">
                {currentLanguage === 'th' ? 'เวอร์ชัน' : 'Version'} 1.0.0
              </div>
              <div className="text-xs text-gray-400">
                {currentLanguage === 'th' ? 'อัพเดทล่าสุด' : 'Last updated'}: {new Date().toLocaleDateString()}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.aside>
  );
};

export default LeftSidebar;