import React from 'react';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import FloatingContactButtons from '@/components/common/FloatingContactButtons';
import './MainLayout.css';

/**
 * Main Application Layout
 * Provides persistent header, main content canvas, corporate footer,
 * and global floating Phone & WhatsApp contact buttons.
 * 
 * @param {Object} props
 * @param {React.ReactNode} props.children
 */
export const MainLayout = ({ children }) => {
  return (
    <div className="nirmex-app-layout">
      {/* Premium Sticky Navbar with Top Contact Bar */}
      <Navbar />

      {/* Main Content Area */}
      <main className="nirmex-main-content" id="main-content">
        {children}
      </main>

      {/* Complete Professional Corporate Footer */}
      <Footer />

      {/* Global Floating Phone & Official WhatsApp Buttons */}
      <FloatingContactButtons />
    </div>
  );
};

export default MainLayout;

