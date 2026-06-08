"use client";

import React from 'react';
import { usePathname } from 'next/navigation';
import { LanguageProvider } from '../context/LanguageContext';
import Navbar from './Navbar';
import Footer from './Footer';
import AIAssistant from './AIAssistant';

export const ClientWrapper: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const pathname = usePathname();
  const isLoginPage = pathname === '/login';

  return (
    <LanguageProvider>
      {/* Hide header navbar on Login page since Login page has its own dedicated top layout in screens */}
      {!isLoginPage && <Navbar />}
      
      {/* Dynamic Content Main Wrap */}
      <div className={`flex flex-col flex-grow overflow-x-hidden ${!isLoginPage ? 'pt-20' : ''}`}>
        {children}
      </div>

      {/* Hide global footer and AI floating badge on Login page */}
      {!isLoginPage && (
        <>
          <Footer />
          <AIAssistant />
        </>
      )}
    </LanguageProvider>
  );
};
export default ClientWrapper;
