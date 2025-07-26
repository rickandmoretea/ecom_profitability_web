'use client'

import React from 'react';
import { motion } from 'framer-motion';
import { 
  Calculator, 
  BarChart3, 
  Bookmark, 
  Info, 
  Menu 
} from 'lucide-react';
import { Language } from '../calculator/i18n';

interface BottomNavigationProps {
  currentLanguage: Language;
  activeTab: string;
  onTabChange: (tab: string) => void;
}

const BottomNavigation: React.FC<BottomNavigationProps> = ({ 
  currentLanguage, 
  activeTab, 
  onTabChange 
}) => {
  const bottomNavItems = {
    th: [
      { 
        id: 'calculate', 
        icon: Calculator, 
        label: 'คำนวณ',
        color: 'blue'
      },
      { 
        id: 'compare', 
        icon: BarChart3, 
        label: 'เปรียบเทียบ',
        color: 'green'
      },
      { 
        id: 'saved', 
        icon: Bookmark, 
        label: 'บันทึก',
        color: 'purple'
      },
      { 
        id: 'guide', 
        icon: Info, 
        label: 'คู่มือ',
        color: 'orange'
      },
      { 
        id: 'more', 
        icon: Menu, 
        label: 'เพิ่มเติม',
        color: 'gray'
      }
    ],
    en: [
      { 
        id: 'calculate', 
        icon: Calculator, 
        label: 'Calculate',
        color: 'blue'
      },
      { 
        id: 'compare', 
        icon: BarChart3, 
        label: 'Compare',
        color: 'green'
      },
      { 
        id: 'saved', 
        icon: Bookmark, 
        label: 'Saved',
        color: 'purple'
      },
      { 
        id: 'guide', 
        icon: Info, 
        label: 'Guide',
        color: 'orange'
      },
      { 
        id: 'more', 
        icon: Menu, 
        label: 'More',
        color: 'gray'
      }
    ]
  };

  const currentItems = bottomNavItems[currentLanguage];

  const getColorClasses = (color: string, isActive: boolean) => {
    const colors = {
      blue: isActive ? 'text-blue-600 bg-blue-50' : 'text-gray-500',
      green: isActive ? 'text-green-600 bg-green-50' : 'text-gray-500',
      purple: isActive ? 'text-purple-600 bg-purple-50' : 'text-gray-500',
      orange: isActive ? 'text-orange-600 bg-orange-50' : 'text-gray-500',
      gray: isActive ? 'text-gray-700 bg-gray-100' : 'text-gray-500'
    };
    return colors[color as keyof typeof colors] || colors.gray;
  };

  return (
    <motion.nav
      className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 px-2 py-1 safe-area-bottom z-50"
      initial={{ y: 100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
    >
      <div className="flex items-center justify-around">
        {currentItems.map((item, index) => {
          const isActive = activeTab === item.id;
          
          return (
            <motion.button
              key={item.id}
              onClick={() => onTabChange(item.id)}
              className={`flex flex-col items-center gap-1 px-3 py-2 rounded-lg transition-all ${
                getColorClasses(item.color, isActive)
              }`}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ 
                delay: index * 0.1,
                type: "spring",
                stiffness: 300,
                damping: 20
              }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <motion.div
                className="relative"
                animate={{ 
                  scale: isActive ? 1.1 : 1,
                  rotate: isActive ? [0, -5, 5, 0] : 0
                }}
                transition={{ duration: 0.3 }}
              >
                <item.icon className="w-5 h-5" />
                
                {/* Active indicator dot */}
                {isActive && (
                  <motion.div
                    className={`absolute -top-1 -right-1 w-2 h-2 rounded-full ${
                      item.color === 'blue' ? 'bg-blue-600' :
                      item.color === 'green' ? 'bg-green-600' :
                      item.color === 'purple' ? 'bg-purple-600' :
                      item.color === 'orange' ? 'bg-orange-600' :
                      'bg-gray-600'
                    }`}
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ 
                      type: "spring",
                      stiffness: 500,
                      damping: 15
                    }}
                  />
                )}
              </motion.div>
              
              <span className="text-xs font-medium leading-tight">
                {item.label}
              </span>
            </motion.button>
          );
        })}
      </div>

      {/* iPhone safe area indicator */}
      <div className="h-safe-area-bottom" />
    </motion.nav>
  );
};

export default BottomNavigation;