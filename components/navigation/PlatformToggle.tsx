'use client'

import React from 'react';
import { motion } from 'framer-motion';
import { Language } from '../calculator/i18n';

interface PlatformToggleProps {
  currentLanguage: Language;
  activePlatform: string;
  onPlatformChange: (platform: string) => void;
}

const PlatformToggle: React.FC<PlatformToggleProps> = ({ 
  currentLanguage, 
  activePlatform, 
  onPlatformChange 
}) => {
  const platforms = {
    th: [
      { 
        id: 'shopee', 
        name: 'Shopee', 
        color: 'bg-orange-500',
        logo: '🛍️'
      },
      { 
        id: 'lazada', 
        name: 'Lazada', 
        color: 'bg-blue-600',
        logo: '🏪'
      },
      { 
        id: 'tiktok', 
        name: 'TikTok Shop', 
        color: 'bg-black',
        logo: '🎵'
      },
      { 
        id: 'all', 
        name: 'ทุกแพลตฟอร์ม', 
        color: 'bg-gradient-to-r from-orange-500 via-blue-600 to-black',
        logo: '📊'
      }
    ],
    en: [
      { 
        id: 'shopee', 
        name: 'Shopee', 
        color: 'bg-orange-500',
        logo: '🛍️'
      },
      { 
        id: 'lazada', 
        name: 'Lazada', 
        color: 'bg-blue-600',
        logo: '🏪'
      },
      { 
        id: 'tiktok', 
        name: 'TikTok Shop', 
        color: 'bg-black',
        logo: '🎵'
      },
      { 
        id: 'all', 
        name: 'All Platforms', 
        color: 'bg-gradient-to-r from-orange-500 via-blue-600 to-black',
        logo: '📊'
      }
    ]
  };

  const currentPlatforms = platforms[currentLanguage];

  return (
    <div className="bg-white border border-gray-200 rounded-xl p-4 mb-6">
      <div className="flex items-center justify-between mb-3">
        <h3 className="font-semibold text-gray-900">
          {currentLanguage === 'th' ? 'เลือกแพลตฟอร์ม' : 'Select Platform'}
        </h3>
        <span className="text-xs text-gray-500">
          {currentLanguage === 'th' ? 'คลิกเพื่อเปลี่ยน' : 'Click to change'}
        </span>
      </div>

      {/* Desktop Platform Toggle */}
      <div className="hidden md:flex bg-gray-100 rounded-lg p-1 space-x-1">
        {currentPlatforms.map((platform, index) => (
          <motion.button
            key={platform.id}
            onClick={() => onPlatformChange(platform.id)}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-md font-medium text-sm transition-all flex-1 ${
              activePlatform === platform.id
                ? 'bg-white text-gray-900 shadow-sm border border-gray-200'
                : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
            }`}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05 }}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs ${
              platform.id === 'all' ? platform.color : `${platform.color} text-white`
            }`}>
              {platform.logo}
            </div>
            <span>{platform.name}</span>
            
            {/* Active indicator */}
            {activePlatform === platform.id && (
              <motion.div
                className="w-2 h-2 rounded-full bg-green-500"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", stiffness: 500, damping: 15 }}
              />
            )}
          </motion.button>
        ))}
      </div>

      {/* Mobile Platform Toggle - Grid */}
      <div className="md:hidden grid grid-cols-2 gap-2">
        {currentPlatforms.map((platform, index) => (
          <motion.button
            key={platform.id}
            onClick={() => onPlatformChange(platform.id)}
            className={`flex flex-col items-center gap-2 p-3 rounded-lg font-medium text-sm transition-all ${
              activePlatform === platform.id
                ? 'bg-blue-50 text-blue-700 border-2 border-blue-200'
                : 'bg-gray-50 text-gray-600 hover:text-gray-900 hover:bg-gray-100 border-2 border-transparent'
            }`}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.1 }}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm ${
              platform.id === 'all' ? platform.color : `${platform.color} text-white`
            }`}>
              {platform.logo}
            </div>
            <span className="text-center leading-tight">{platform.name}</span>
            
            {/* Active indicator for mobile */}
            {activePlatform === platform.id && (
              <motion.div
                className="w-1 h-1 rounded-full bg-blue-500"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", stiffness: 500, damping: 15 }}
              />
            )}
          </motion.button>
        ))}
      </div>

      {/* Platform Info */}
      <motion.div 
        className="mt-3 p-3 bg-gray-50 rounded-lg"
        key={activePlatform}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
      >
        <div className="text-xs text-gray-600">
          {activePlatform === 'all' ? (
            currentLanguage === 'th' 
              ? 'แสดงผลเปรียบเทียบทุกแพลตฟอร์ม' 
              : 'Showing comparison across all platforms'
          ) : (
            `${currentLanguage === 'th' ? 'กำลังคำนวณสำหรับ' : 'Calculating for'} ${
              currentPlatforms.find(p => p.id === activePlatform)?.name
            }`
          )}
        </div>
      </motion.div>
    </div>
  );
};

export default PlatformToggle;