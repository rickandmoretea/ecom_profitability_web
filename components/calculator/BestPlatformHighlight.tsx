'use client'

import React from 'react';
import { TrendingUp } from 'lucide-react';
import { motion } from 'framer-motion';
import { CalculationResult } from './types';
import { platformFees } from './constants';
import { useTranslation, Language } from './i18n';

interface BestPlatformHighlightProps {
  results: {
    shopee: CalculationResult;
    lazada: CalculationResult;
    tiktok: CalculationResult;
  };
  language?: Language;
  orderQuantity: number;
}

const BestPlatformHighlight: React.FC<BestPlatformHighlightProps> = ({ results, language = 'th', orderQuantity }) => {
  const t = useTranslation(language);
  const bestPlatform = Object.entries(results).reduce((best, [platform, result]) => 
    result.grossProfit > best.profit ? { platform, profit: result.grossProfit } : best
  , { platform: 'shopee', profit: results.shopee.grossProfit });

  return (
    <motion.div 
      className="bg-gradient-to-r from-green-50 to-emerald-50 border-2 border-green-200 rounded-xl p-6 mb-6 text-center break-words"
      initial={{ opacity: 0, scale: 0.9, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ 
        type: "spring",
        damping: 20,
        stiffness: 100,
        delay: 0.3
      }}
      whileHover={{
        scale: 1.02,
        transition: { duration: 0.2 }
      }}
    >
      <motion.h2 
        className="text-xl font-semibold text-green-800 mb-2 flex items-center gap-2 justify-center"
        initial={{ y: -10, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.5 }}
      >
        <motion.div
          animate={{ 
            y: [0, -5, 0],
            rotate: [0, 5, -5, 0]
          }}
          transition={{ 
            duration: 2,
            repeat: Infinity,
            delay: 0.8
          }}
        >
          <TrendingUp className="w-5 h-5" />
        </motion.div>
        {t.bestPlatformHighlight}
      </motion.h2>
      <motion.p 
        className="text-green-700 text-base md:text-lg"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.7 }}
      >
        <motion.span 
          className="font-bold capitalize"
          initial={{ scale: 0.8 }}
          animate={{ scale: 1 }}
          transition={{ 
            type: "spring",
            delay: 0.9,
            damping: 15,
            stiffness: 200
          }}
        >
          {platformFees[bestPlatform.platform as keyof typeof platformFees].name}
        </motion.span> {language === 'th' ? 'ให้กำไรสูงสุดต่อออเดอร์:' : 'offers the highest profit per order:'}
        <motion.span 
          className="font-bold text-xl ml-2"
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ 
            type: "spring",
            delay: 1.1,
            damping: 12,
            stiffness: 150
          }}
        >
          ฿{bestPlatform.profit.toLocaleString()}
        </motion.span>
      </motion.p>
      {orderQuantity > 1 && (
        <motion.p 
          className="text-green-700 mt-2 text-base md:text-lg"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.3 }}
        >
          {language === 'th' ? 'กำไรรวมสำหรับ' : 'Total profit for'} {orderQuantity} {language === 'th' ? 'ออเดอร์' : 'orders'}:
          <motion.span 
            className="font-bold text-xl ml-2"
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ 
              type: "spring",
              delay: 1.5,
              damping: 12,
              stiffness: 150
            }}
          >
            ฿{(bestPlatform.profit * orderQuantity).toLocaleString()}
          </motion.span>
        </motion.p>
      )}
    </motion.div>
  );
};

export default BestPlatformHighlight; 