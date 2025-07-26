'use client'

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import MainHeader from '../navigation/MainHeader';
import LeftSidebar from '../navigation/LeftSidebar';
import TabNavigation from '../navigation/TabNavigation';
import BottomNavigation from '../navigation/BottomNavigation';
import PlatformToggle from '../navigation/PlatformToggle';
import QuickActionsBar from '../navigation/QuickActionsBar';
import Breadcrumb from '../navigation/Breadcrumb';
import { Language } from '../calculator/i18n';

interface EnhancedLayoutProps {
  children: React.ReactNode;
}

const EnhancedLayout: React.FC<EnhancedLayoutProps> = ({ children }) => {
  const [language, setLanguage] = useState<Language>('th');
  const [activeSection, setActiveSection] = useState('quick-calculator');
  const [activeTab, setActiveTab] = useState('single-product');
  const [activePlatform, setActivePlatform] = useState('all');
  const [isMobile, setIsMobile] = useState(false);

  // Detect mobile device
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // Load saved preferences
  useEffect(() => {
    const savedLanguage = localStorage.getItem('preferred-language') as Language;
    if (savedLanguage) {
      setLanguage(savedLanguage);
    }
  }, []);

  // Save language preference
  const handleLanguageChange = (newLanguage: Language) => {
    setLanguage(newLanguage);
    localStorage.setItem('preferred-language', newLanguage);
  };

  // Quick actions handlers
  const handleClearAll = () => {
    // Implementation for clearing all data
    console.log('Clearing all data...');
  };

  const handleLoadExample = () => {
    // Implementation for loading example data
    console.log('Loading example data...');
  };

  const handleExport = () => {
    // Implementation for exporting data
    console.log('Exporting data...');
  };

  const handleShare = () => {
    // Implementation for sharing
    console.log('Sharing calculation...');
  };

  // Breadcrumb items
  const breadcrumbItems = [
    { 
      label: language === 'th' ? 'คำนวณกำไร' : 'Calculator',
      href: '/'
    },
    { 
      label: language === 'th' ? 'เปรียบเทียบแพลตฟอร์ม' : 'Platform Comparison',
      href: '/comparison'
    },
    { 
      label: language === 'th' ? 'ผลลัพธ์' : 'Results',
      active: true
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Main Header */}
      <MainHeader 
        currentLanguage={language}
        onLanguageChange={handleLanguageChange}
      />

      {/* Breadcrumb */}
      <Breadcrumb 
        currentLanguage={language}
        items={breadcrumbItems}
      />

      {/* Tab Navigation */}
      <TabNavigation
        currentLanguage={language}
        activeTab={activeTab}
        onTabChange={setActiveTab}
      />

      <div className="flex">
        {/* Left Sidebar - Hidden on mobile */}
        {!isMobile && (
          <LeftSidebar
            currentLanguage={language}
            activeSection={activeSection}
            onSectionChange={setActiveSection}
          />
        )}

        {/* Main Content Area */}
        <main className="flex-1 min-h-screen">
          <div className="max-w-7xl mx-auto p-6">
            {/* Platform Toggle */}
            <PlatformToggle
              currentLanguage={language}
              activePlatform={activePlatform}
              onPlatformChange={setActivePlatform}
            />

            {/* Quick Actions Bar */}
            <QuickActionsBar
              currentLanguage={language}
              onClearAll={handleClearAll}
              onLoadExample={handleLoadExample}
              onExport={handleExport}
              onShare={handleShare}
            />

            {/* Dynamic Content */}
            <motion.div
              key={`${activeSection}-${activeTab}-${activePlatform}`}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
            >
              {children}
            </motion.div>

            {/* Mobile bottom spacing to prevent content hiding behind bottom nav */}
            <div className="md:hidden h-20" />
          </div>
        </main>
      </div>

      {/* Bottom Navigation - Mobile only */}
      <BottomNavigation
        currentLanguage={language}
        activeTab={activeSection}
        onTabChange={setActiveSection}
      />

      {/* Keyboard shortcuts listener */}
      <div className="hidden">
        <div
          onKeyDown={(e) => {
            if (e.ctrlKey || e.metaKey) {
              switch (e.key) {
                case 'l':
                  e.preventDefault();
                  handleClearAll();
                  break;
                case 'e':
                  e.preventDefault();
                  handleExport();
                  break;
                default:
                  break;
              }
            }
          }}
          tabIndex={-1}
        />
      </div>
    </div>
  );
};

export default EnhancedLayout;