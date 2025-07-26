'use client'

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Trash2, 
  FileText, 
  Download, 
  Share2,
  Copy,
  CheckCircle
} from 'lucide-react';
import { Language } from '../calculator/i18n';

interface QuickActionsBarProps {
  currentLanguage: Language;
  onClearAll?: () => void;
  onLoadExample?: () => void;
  onExport?: () => void;
  onShare?: () => void;
}

const QuickActionsBar: React.FC<QuickActionsBarProps> = ({ 
  currentLanguage,
  onClearAll,
  onLoadExample,
  onExport,
  onShare
}) => {
  const [copiedAction, setCopiedAction] = useState<string | null>(null);

  const actions = {
    th: [
      { 
        id: 'clear',
        icon: Trash2, 
        label: 'ล้างข้อมูล',
        description: 'ล้างการคำนวณทั้งหมด',
        color: 'red',
        action: onClearAll
      },
      { 
        id: 'example',
        icon: FileText, 
        label: 'ตัวอย่าง',
        description: 'โหลดข้อมูลตัวอย่าง',
        color: 'blue',
        action: onLoadExample
      },
      { 
        id: 'export',
        icon: Download, 
        label: 'ส่งออก',
        description: 'ดาวน์โหลดผลลัพธ์',
        color: 'green',
        action: onExport
      },
      { 
        id: 'share',
        icon: Share2, 
        label: 'แชร์',
        description: 'แชร์การคำนวณ',
        color: 'purple',
        action: onShare
      }
    ],
    en: [
      { 
        id: 'clear',
        icon: Trash2, 
        label: 'Clear All',
        description: 'Clear all calculations',
        color: 'red',
        action: onClearAll
      },
      { 
        id: 'example',
        icon: FileText, 
        label: 'Load Example',
        description: 'Load sample data',
        color: 'blue',
        action: onLoadExample
      },
      { 
        id: 'export',
        icon: Download, 
        label: 'Export',
        description: 'Download results',
        color: 'green',
        action: onExport
      },
      { 
        id: 'share',
        icon: Share2, 
        label: 'Share',
        description: 'Share calculation',
        color: 'purple',
        action: onShare
      }
    ]
  };

  const currentActions = actions[currentLanguage];

  const getColorClasses = (color: string) => {
    const colors = {
      red: 'text-red-600 bg-red-50 hover:bg-red-100 border-red-200',
      blue: 'text-blue-600 bg-blue-50 hover:bg-blue-100 border-blue-200',
      green: 'text-green-600 bg-green-50 hover:bg-green-100 border-green-200',
      purple: 'text-purple-600 bg-purple-50 hover:bg-purple-100 border-purple-200'
    };
    return colors[color as keyof typeof colors] || colors.blue;
  };

  const handleAction = async (actionId: string, actionFn?: () => void) => {
    if (actionFn) {
      actionFn();
    }

    // Show success animation
    setCopiedAction(actionId);
    setTimeout(() => setCopiedAction(null), 2000);
  };

  return (
    <motion.div
      className="bg-white border border-gray-200 rounded-xl p-4 mb-6"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="flex items-center justify-between mb-3">
        <h3 className="font-semibold text-gray-900">
          {currentLanguage === 'th' ? 'การดำเนินการด่วน' : 'Quick Actions'}
        </h3>
        <span className="text-xs text-gray-500">
          {currentLanguage === 'th' ? 'เครื่องมือช่วยเหลือ' : 'Helper tools'}
        </span>
      </div>

      {/* Desktop Actions */}
      <div className="hidden md:flex gap-2">
        {currentActions.map((action, index) => (
          <motion.button
            key={action.id}
            onClick={() => handleAction(action.id, action.action)}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-lg font-medium text-sm transition-all border ${
              getColorClasses(action.color)
            }`}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.05 }}
            whileHover={{ scale: 1.02, y: -2 }}
            whileTap={{ scale: 0.98 }}
            title={action.description}
          >
            <motion.div
              animate={{ 
                rotate: copiedAction === action.id ? 360 : 0,
                scale: copiedAction === action.id ? 1.2 : 1
              }}
              transition={{ duration: 0.3 }}
            >
              {copiedAction === action.id ? (
                <CheckCircle className="w-4 h-4" />
              ) : (
                <action.icon className="w-4 h-4" />
              )}
            </motion.div>
            <span>{action.label}</span>
          </motion.button>
        ))}
      </div>

      {/* Mobile Actions - Grid */}
      <div className="md:hidden grid grid-cols-2 gap-2">
        {currentActions.map((action, index) => (
          <motion.button
            key={action.id}
            onClick={() => handleAction(action.id, action.action)}
            className={`flex flex-col items-center gap-2 p-3 rounded-lg font-medium text-sm transition-all border ${
              getColorClasses(action.color)
            }`}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.1 }}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <motion.div
              animate={{ 
                rotate: copiedAction === action.id ? 360 : 0,
                scale: copiedAction === action.id ? 1.3 : 1
              }}
              transition={{ duration: 0.3 }}
            >
              {copiedAction === action.id ? (
                <CheckCircle className="w-5 h-5" />
              ) : (
                <action.icon className="w-5 h-5" />
              )}
            </motion.div>
            <span className="text-center leading-tight">{action.label}</span>
          </motion.button>
        ))}
      </div>

      {/* Action Success Message */}
      <motion.div
        className="mt-3"
        initial={{ opacity: 0, height: 0 }}
        animate={{ 
          opacity: copiedAction ? 1 : 0,
          height: copiedAction ? 'auto' : 0
        }}
        transition={{ duration: 0.2 }}
      >
        {copiedAction && (
          <div className="p-2 bg-green-50 border border-green-200 rounded-lg">
            <div className="flex items-center gap-2 text-green-700 text-sm">
              <CheckCircle className="w-4 h-4" />
              <span>
                {currentLanguage === 'th' 
                  ? `${currentActions.find(a => a.id === copiedAction)?.label} สำเร็จ!`
                  : `${currentActions.find(a => a.id === copiedAction)?.label} completed!`
                }
              </span>
            </div>
          </div>
        )}
      </motion.div>

      {/* Keyboard Shortcuts Info */}
      <div className="mt-3 pt-3 border-t border-gray-100">
        <div className="text-xs text-gray-500 space-y-1">
          <div className="flex justify-between">
            <span>{currentLanguage === 'th' ? 'คีย์ลัด:' : 'Shortcuts:'}</span>
            <div className="space-x-2">
              <kbd className="px-1 py-0.5 bg-gray-100 rounded text-xs">Ctrl+L</kbd>
              <span>{currentLanguage === 'th' ? 'ล้าง' : 'Clear'}</span>
            </div>
          </div>
          <div className="flex justify-between">
            <span></span>
            <div className="space-x-2">
              <kbd className="px-1 py-0.5 bg-gray-100 rounded text-xs">Ctrl+E</kbd>
              <span>{currentLanguage === 'th' ? 'ส่งออก' : 'Export'}</span>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default QuickActionsBar;