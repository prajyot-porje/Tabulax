'use client';

import React, { useState, useEffect } from 'react';
import { Header } from './Header';
import { SidebarNav, DocSectionId } from './SidebarNav';
import { TableOfContents } from './TableOfContents';
import { SearchModal } from './SearchModal';
import { OverviewDoc } from './docs/OverviewDoc';
import { InstallationDoc } from './docs/InstallationDoc';
import { QuickstartDoc } from './docs/QuickstartDoc';
import { CoreFeaturesDoc } from './docs/CoreFeaturesDoc';
import { ConfigurationDoc } from './docs/ConfigurationDoc';
import { ApiReferenceDoc } from './docs/ApiReferenceDoc';
import { BenchmarksDoc } from './docs/BenchmarksDoc';
import { IntegrationsDoc } from './docs/IntegrationsDoc';
import { PlaygroundDoc } from './docs/PlaygroundDoc';
import { motion, AnimatePresence } from 'framer-motion';

export const DocsLayout: React.FC = () => {
  const [activeSection, setActiveSection] = useState<DocSectionId>('overview');
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setIsSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const renderContent = () => {
    switch (activeSection) {
      case 'overview':
        return <OverviewDoc onNavigateToPlayground={() => setActiveSection('playground')} />;
      case 'installation':
        return <InstallationDoc />;
      case 'quickstart':
        return <QuickstartDoc />;
      case 'core-features':
        return <CoreFeaturesDoc />;
      case 'configuration':
        return <ConfigurationDoc />;
      case 'api':
        return <ApiReferenceDoc />;
      case 'benchmarks':
        return <BenchmarksDoc />;
      case 'integrations':
        return <IntegrationsDoc />;
      case 'playground':
        return <PlaygroundDoc />;
      default:
        return <OverviewDoc onNavigateToPlayground={() => setActiveSection('playground')} />;
    }
  };

  return (
    <div className="min-h-screen bg-background text-foreground font-sans antialiased selection:bg-[#5B21B6] selection:text-white">
      
      {/* Header */}
      <Header
        onOpenSearch={() => setIsSearchOpen(true)}
        mobileMenuOpen={mobileMenuOpen}
        setMobileMenuOpen={setMobileMenuOpen}
      />

      {/* Main Workspace Frame */}
      <div className="mx-auto flex max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Fixed / Sticky Left Sidebar */}
        <SidebarNav
          activeSection={activeSection}
          onSelectSection={(id) => {
            setActiveSection(id);
            window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
          }}
          mobileMenuOpen={mobileMenuOpen}
          setMobileMenuOpen={setMobileMenuOpen}
        />

        {/* Main Central Documentation Content Canvas */}
        <main className="min-w-0 flex-1 py-10 lg:px-10">
          <div className="mx-auto max-w-4xl">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeSection}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.18, ease: [0.23, 1, 0.32, 1] }}
              >
                {renderContent()}
              </motion.div>
            </AnimatePresence>
          </div>
        </main>

        {/* Right Sidebar Table of Contents */}
        <TableOfContents activeSection={activeSection} />

      </div>

      {/* Command Search Modal */}
      <SearchModal
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        onSelectSection={(id) => {
          setActiveSection(id);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
      />

    </div>
  );
};
