'use client'

import React from 'react';
import { motion } from 'framer-motion';
import { CalculationResult } from './types';
import { platformFees } from './constants';
import { useTranslation } from './i18n';

interface PlatformComparisonCardsProps {
  results: {
    shopee: CalculationResult;
    lazada: CalculationResult;
    tiktok: CalculationResult;
  };
  language: 'th' | 'en';
  orderQuantity: number;
}

const PlatformComparisonCards: React.FC<PlatformComparisonCardsProps> = ({ results, language, orderQuantity }) => {
  const t = useTranslation(language);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.1
      }
    }
  };

  const cardVariants = {
    hidden: { 
      opacity: 0, 
      y: 30,
      scale: 0.95
    },
    visible: { 
      opacity: 1, 
      y: 0,
      scale: 1,
      transition: {
        type: "spring" as const,
        damping: 20,
        stiffness: 100
      }
    },
    hover: {
      y: -8,
      scale: 1.02,
      transition: {
        type: "spring" as const,
        damping: 15,
        stiffness: 200
      }
    }
  };

  const statVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: { 
      opacity: 1, 
      x: 0,
      transition: { duration: 0.4 }
    }
  };
  
  return (
    <motion.div 
      className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      {Object.entries(results).map(([platform, result], index) => (
        <motion.div 
          key={platform} 
          className="bg-white rounded-xl border-2 border-gray-200 p-6 cursor-pointer"
          variants={cardVariants}
          whileHover="hover"
          whileTap={{ scale: 0.98 }}
        >
          <motion.div 
            className="flex items-center gap-3 mb-4"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 + 0.3 }}
          >
            <motion.div 
              className={`w-4 h-4 rounded-full ${platformFees[platform as keyof typeof platformFees].color}`}
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ 
                type: "spring",
                delay: index * 0.1 + 0.4,
                damping: 10,
                stiffness: 200
              }}
            />
            <motion.h3 
              className="font-bold text-lg"
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 + 0.5 }}
            >
              {platformFees[platform as keyof typeof platformFees].name}
            </motion.h3>
          </motion.div>
          
          <motion.div 
            className="space-y-3"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: index * 0.1 + 0.6 }}
          >
            <motion.div 
              className="bg-green-50 rounded-lg p-3"
              variants={statVariants}
              whileHover={{ scale: 1.05, backgroundColor: "#dcfce7" }}
            >
              <p className="text-sm text-green-600 font-medium">{t.grossProfit}</p>
              <motion.p 
                className="text-xl font-bold text-green-700"
                initial={{ scale: 0.5, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ 
                  type: "spring",
                  delay: index * 0.1 + 0.8,
                  damping: 15,
                  stiffness: 100
                }}
              >
                ฿{result.grossProfit.toLocaleString()}
              </motion.p>
              {orderQuantity > 1 && (
                <motion.p 
                  className="text-xs text-green-700 mt-1"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 + 1.0 }}
                >
                  {language === 'th' ? 'กำไรรวม' : 'Total'}: <span className="font-bold">฿{(result.grossProfit * orderQuantity).toLocaleString()}</span>
                </motion.p>
              )}
            </motion.div>
            
            <motion.div 
              className="bg-blue-50 rounded-lg p-3"
              variants={statVariants}
              whileHover={{ scale: 1.05, backgroundColor: "#dbeafe" }}
            >
              <p className="text-sm text-blue-600 font-medium">{t.profitMargin}</p>
              <motion.p 
                className="text-xl font-bold text-blue-700"
                initial={{ scale: 0.5, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ 
                  type: "spring",
                  delay: index * 0.1 + 0.9,
                  damping: 15,
                  stiffness: 100
                }}
              >
                {result.profitMargin.toFixed(1)}%
              </motion.p>
              {orderQuantity > 1 && (
                <motion.p 
                  className="text-xs text-blue-700 mt-1"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 + 1.1 }}
                >
                  {language === 'th' ? 'ออเดอร์รวม' : 'Total orders'}: <span className="font-bold">{orderQuantity}</span>
                </motion.p>
              )}
            </motion.div>
            
            <motion.div 
              className="bg-red-50 rounded-lg p-3"
              variants={statVariants}
              whileHover={{ scale: 1.05, backgroundColor: "#fef2f2" }}
            >
              <p className="text-sm text-red-600 font-medium">{t.totalFeeRate}</p>
              <motion.p 
                className="text-lg font-bold text-red-700"
                initial={{ scale: 0.5, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ 
                  type: "spring",
                  delay: index * 0.1 + 1.0,
                  damping: 15,
                  stiffness: 100
                }}
              >
                {result.totalFeeRate.toFixed(2)}%
              </motion.p>
            </motion.div>
          </motion.div>
        </motion.div>
      ))}
    </motion.div>
  );
};

export default PlatformComparisonCards;