import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ScreenType } from './types';
import { Sidebar } from './components/Sidebar';
import { Header } from './components/Header';
import { DashboardView } from './components/DashboardView';
import { CoachView } from './components/CoachView';
import { StudentsView } from './components/StudentsView';
import { CoursesView } from './components/CoursesView';
import { KnowledgeBaseView } from './components/KnowledgeBaseView';
import { UpgradeModal } from './components/UpgradeModal';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<ScreenType>('dashboard');
  const [transitionDirection, setTransitionDirection] = useState<'push' | 'push_back'>('push');
  const [activePromptForCoach, setActivePromptForCoach] = useState<string | undefined>(undefined);
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isUpgradeModalOpen, setIsUpgradeModalOpen] = useState(false);

  const handleNavigate = (targetScreen: ScreenType, initialPrompt?: string) => {
    if (targetScreen === currentScreen && !initialPrompt) return;

    if (currentScreen === 'coach' && targetScreen === 'dashboard') {
      setTransitionDirection('push_back');
    } else {
      setTransitionDirection('push');
    }

    if (initialPrompt) {
      setActivePromptForCoach(initialPrompt);
    } else if (targetScreen !== 'coach') {
      setActivePromptForCoach(undefined);
    }

    setCurrentScreen(targetScreen);
    setIsMobileMenuOpen(false);
  };

  const handleNavigateToCoachWithPrompt = (prompt: string) => {
    handleNavigate('coach', prompt);
  };

  const handleToggleDarkMode = () => {
    setIsDarkMode((prev) => !prev);
    if (!isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  };

  // Motion variants for push vs push_back
  const pageVariants = {
    pushInitial: { x: '100%', opacity: 0 },
    pushAnimate: { x: 0, opacity: 1 },
    pushExit: { x: '-30%', opacity: 0 },

    pushBackInitial: { x: '-30%', opacity: 0 },
    pushBackAnimate: { x: 0, opacity: 1 },
    pushBackExit: { x: '100%', opacity: 0 },
  };

  const isPush = transitionDirection === 'push';

  return (
    <div className={`flex h-screen overflow-hidden antialiased font-body text-base ${isDarkMode ? 'dark bg-[#191c1e] text-[#eff1f3]' : 'bg-[#f7f9fb] text-[#191c1e]'}`}>
      {/* Sidebar Navigation */}
      <Sidebar
        currentScreen={currentScreen}
        onNavigate={(screen) => handleNavigate(screen)}
        onOpenUpgrade={() => setIsUpgradeModalOpen(true)}
      />

      {/* Mobile Drawer Menu */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-50 flex md:hidden">
          <div
            className="fixed inset-0 bg-black/50 backdrop-blur-xs"
            onClick={() => setIsMobileMenuOpen(false)}
          />
          <div className="relative w-72 bg-surface h-full shadow-2xl flex flex-col z-10">
            <Sidebar
              currentScreen={currentScreen}
              onNavigate={(screen) => handleNavigate(screen)}
              onOpenUpgrade={() => {
                setIsMobileMenuOpen(false);
                setIsUpgradeModalOpen(true);
              }}
            />
          </div>
        </div>
      )}

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col h-screen overflow-hidden bg-background relative">
        <Header
          onSearchSubmit={(query) => handleNavigateToCoachWithPrompt(query)}
          onNavigate={(screen) => handleNavigate(screen)}
          isDarkMode={isDarkMode}
          onToggleDarkMode={handleToggleDarkMode}
          onOpenMobileMenu={() => setIsMobileMenuOpen(true)}
        />

        {/* Dynamic Screen View Container with Motion Transition */}
        <div className="flex-1 flex flex-col relative overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentScreen}
              initial={isPush ? pageVariants.pushInitial : pageVariants.pushBackInitial}
              animate={isPush ? pageVariants.pushAnimate : pageVariants.pushBackAnimate}
              exit={isPush ? pageVariants.pushExit : pageVariants.pushBackExit}
              transition={{ duration: 0.35, ease: [0.25, 0.1, 0.25, 1.0] }}
              className="flex-1 flex flex-col h-full overflow-y-auto"
            >
              {currentScreen === 'dashboard' && (
                <DashboardView
                  onNavigateToCoach={(prompt) => handleNavigate('coach', prompt)}
                  onNavigateToKnowledge={() => handleNavigate('knowledge')}
                  onNavigateToStudents={() => handleNavigate('students')}
                  onNavigateToCourses={() => handleNavigate('courses')}
                />
              )}

              {currentScreen === 'coach' && (
                <CoachView
                  initialPrompt={activePromptForCoach}
                  onNavigateToDashboard={() => handleNavigate('dashboard')}
                />
              )}

              {currentScreen === 'students' && (
                <StudentsView
                  onNavigateToCoachWithPrompt={handleNavigateToCoachWithPrompt}
                />
              )}

              {currentScreen === 'courses' && (
                <CoursesView
                  onNavigateToCoachWithPrompt={handleNavigateToCoachWithPrompt}
                />
              )}

              {currentScreen === 'knowledge' && (
                <KnowledgeBaseView
                  onNavigateToCoachWithPrompt={handleNavigateToCoachWithPrompt}
                />
              )}

              {currentScreen === 'settings' && (
                <div className="p-8 space-y-4">
                  <h2 className="font-headline text-2xl font-bold">Facility & Account Settings</h2>
                  <div className="glass-panel p-6 rounded-2xl max-w-xl space-y-4">
                    <div>
                      <label className="block text-xs font-bold text-[#737687] mb-1">Facility Name</label>
                      <input type="text" defaultValue="Golden Oaks Senior Care" className="w-full p-2.5 bg-white border border-[#c2c6d8] rounded-xl text-sm" />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-[#737687] mb-1">State & License Stage</label>
                      <input type="text" defaultValue="California CDSS Title 22 (6-Bed)" className="w-full p-2.5 bg-white border border-[#c2c6d8] rounded-xl text-sm" />
                    </div>
                  </div>
                </div>
              )}

              {currentScreen === 'support' && (
                <div className="p-8 space-y-4">
                  <h2 className="font-headline text-2xl font-bold">ALBLA Support & Licensing Helpdesk</h2>
                  <div className="glass-panel p-6 rounded-2xl max-w-xl space-y-2 text-sm text-[#424656]">
                    <p>Need expedited Title 22 compliance assistance?</p>
                    <button
                      onClick={() => handleNavigateToCoachWithPrompt("Help me troubleshoot my RCFE CCLD application review.")}
                      className="bg-[#004dcd] text-white px-4 py-2 rounded-xl text-xs font-bold"
                    >
                      Connect with AI Support
                    </button>
                  </div>
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </main>

      {/* Upgrade Modal */}
      <UpgradeModal
        isOpen={isUpgradeModalOpen}
        onClose={() => setIsUpgradeModalOpen(false)}
      />
    </div>
  );
}
