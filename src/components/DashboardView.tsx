import React, { useState } from 'react';
import { ParticleSystem } from './ParticleSystem';

interface DashboardViewProps {
  onNavigateToCoach: (initialPrompt?: string) => void;
  onNavigateToKnowledge: () => void;
  onNavigateToStudents: () => void;
  onNavigateToCourses: () => void;
}

export const DashboardView: React.FC<DashboardViewProps> = ({
  onNavigateToCoach,
  onNavigateToKnowledge,
  onNavigateToStudents,
  onNavigateToCourses,
}) => {
  const [promptInput, setPromptInput] = useState('');

  const handleSendClick = () => {
    onNavigateToCoach(promptInput);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendClick();
    }
  };

  const quickTopics = [
    { label: 'Title 22 Physical Plant Requirements', prompt: 'What are the main Title 22 physical plant and bedroom requirements for a 6-bed RCFE?' },
    { label: 'Initial RCFE License Application (LIC 200)', prompt: 'Guide me through completing LIC 200 and Component III of the RCFE application.' },
    { label: 'Medication Administration Policies', prompt: 'How do I draft compliant medication assistance policies for assisted living residents?' },
    { label: 'Staff Training & 40-Hour Requirement', prompt: 'What are the mandatory 40-hour staff training topics required before caring for residents?' },
  ];

  return (
    <div className="flex-1 overflow-y-auto p-4 md:p-8 space-y-6 md:space-y-8 relative bg-[#F8FAFC]">
      {/* Hero Glass Panel */}
      <div 
        id="hero-banner"
        className="glass-panel interactive rounded-2xl p-6 md:p-8 flex flex-col md:flex-row items-center justify-between gap-6 relative overflow-hidden animate-fade-in-up bg-white border border-slate-200 shadow-xs"
      >
        <ParticleSystem />
        <div className="absolute inset-0 bg-gradient-to-br from-blue-50/50 to-slate-100/50 z-0" />

        <div className="relative z-10 max-w-2xl w-full">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 text-blue-700 text-xs font-semibold mb-3 border border-blue-200">
            <span className="w-2 h-2 rounded-full bg-blue-600 animate-ping" />
            RCFE Licensing Master Plan • California CDSS / CCLD Ready
          </div>
          <h2 className="font-headline text-2xl md:text-3xl font-bold text-slate-800 mb-2">
            Welcome back, John.
          </h2>
          <p className="font-body text-sm text-slate-600 mb-6">
            Continue building your Assisted Living Business with Professor Lawrence AI.
          </p>

          <div className="grid grid-cols-3 gap-4">
            <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-100">
              <p className="text-[10px] uppercase tracking-wider font-bold text-slate-400 mb-1">Current Stage</p>
              <div className="flex items-center gap-2">
                <div className="flex-1 h-1.5 bg-slate-200 rounded-full overflow-hidden">
                  <div className="h-full bg-blue-600" style={{ width: '65%' }} />
                </div>
                <span className="text-base font-bold text-slate-800">65%</span>
              </div>
            </div>

            <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-100">
              <p className="text-[10px] uppercase tracking-wider font-bold text-slate-400 mb-1">AI Score</p>
              <div className="flex items-center gap-1.5 text-blue-600 font-bold">
                <span className="material-symbols-outlined text-lg">psychology</span>
                <span className="text-base font-bold">92%</span>
              </div>
            </div>

            <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-100">
              <p className="text-[10px] uppercase tracking-wider font-bold text-slate-400 mb-1">Target Opening</p>
              <div className="flex items-center gap-1 text-emerald-700 font-bold">
                <span className="material-symbols-outlined text-lg">event_available</span>
                <span className="text-xs font-bold">Q4 2026</span>
              </div>
            </div>
          </div>
        </div>

        {/* 3D Robot Assistant Image */}
        <div className="relative z-10 w-40 h-40 md:w-48 md:h-48 flex-shrink-0 hidden sm:block">
          <img
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuBlMEhwbLsM60upOYr-NBedKtRZJOdGTUrY9Dnb3T_j6gaX5fk72a5Hf0YhQPPSaC5wux_KkN-LvL7JqdxBgLFRYZSuI-cDuKh0QL7PWGW1UwTeddN3nEzQ_Q8n1047GpkumZ89E1rXS6NgfKOSz1Y2re_KbLChGnfkZIL7L7xKnebbjsIkCRYwv0nXMlj6URn_q51ZBz3yjlLnd5LDblWySlZN-ZM9OVoIP4HZ6hJrJZ3k1WEIkzGylg"
            alt="AI Assistant"
            className="w-full h-full object-contain hover:scale-105 transition-transform duration-500 drop-shadow-xs"
          />
        </div>
      </div>

      {/* Professor Lawrence AI Widget */}
      <div className="glass-panel interactive rounded-2xl p-6 border border-slate-200 bg-white shadow-xs relative overflow-hidden animate-fade-in-up">
        <div className="flex items-center gap-3 mb-5 pb-4 border-b border-slate-100">
          <div className="w-10 h-10 rounded-xl bg-slate-900 text-white flex items-center justify-center shadow-xs">
            <span className="material-symbols-outlined text-xl">smart_toy</span>
          </div>
          <div>
            <h3 className="font-headline text-lg font-bold text-slate-800">
              Professor Lawrence
            </h3>
            <p className="text-xs text-blue-600 font-semibold flex items-center gap-1.5 mt-0.5">
              <span className="w-2 h-2 rounded-full bg-blue-600 ai-pulse" />
              Live AI Session • RCFE Executive Business Coach
            </p>
          </div>
        </div>

        {/* Text Area Input */}
        <div className="relative">
          <textarea
            value={promptInput}
            onChange={(e) => setPromptInput(e.target.value)}
            onKeyDown={handleKeyDown}
            className="w-full h-28 bg-slate-50 border border-slate-200 rounded-xl p-4 pr-32 resize-none focus:outline-none focus:border-blue-500 focus:bg-white transition-all text-xs text-slate-800 placeholder:text-slate-400"
            placeholder="Ask Professor Lawrence about Title 22, LIC 200 application, physical plant requirements, resident care..."
          />

          <div className="absolute bottom-3 right-3 flex items-center gap-2">
            <button
              type="button"
              onClick={() => setPromptInput((prev) => prev + " [Voice dictation active: Tell me about physical plant inspection...]")}
              title="Voice Input"
              className="p-1.5 text-slate-400 hover:text-slate-700 rounded-lg hover:bg-slate-100 transition-colors"
            >
              <span className="material-symbols-outlined text-lg">mic</span>
            </button>
            <button
              type="button"
              onClick={() => setPromptInput((prev) => prev + " [Attach document: RCFE_Facility_Layout.pdf]")}
              title="Attach File / Floor Plan"
              className="p-1.5 text-slate-400 hover:text-slate-700 rounded-lg hover:bg-slate-100 transition-colors"
            >
              <span className="material-symbols-outlined text-lg">attach_file</span>
            </button>

            {/* SEND BUTTON - Matching xpath: //button[contains(@class, 'bg-secondary') and .//span[text()='send']] */}
            <button
              onClick={handleSendClick}
              title="Send to Professor Lawrence"
              className="bg-secondary text-white p-2 rounded-full hover:bg-secondary/90 transition-colors shadow-xs flex items-center justify-center cursor-pointer w-8 h-8"
            >
              <span className="material-symbols-outlined text-sm">send</span>
            </button>
          </div>
        </div>

        {/* Quick Topics */}
        <div className="mt-4 flex flex-wrap gap-2">
          <span className="text-xs text-slate-400 font-medium flex items-center gap-1 mr-1">
            <span className="material-symbols-outlined text-sm text-blue-600">auto_awesome</span>
            Suggested Prompts:
          </span>
          {quickTopics.map((topic, i) => (
            <button
              key={i}
              onClick={() => onNavigateToCoach(topic.prompt)}
              className="text-xs bg-slate-50 hover:bg-blue-600 hover:text-white text-slate-600 px-3 py-1 rounded-full border border-slate-200 transition-all font-medium shadow-2xs"
            >
              {topic.label}
            </button>
          ))}
        </div>
      </div>

      {/* RCFE Licensing & Business Tracker Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Card 1: Licensing Application Progress */}
        <div 
          onClick={onNavigateToKnowledge}
          className="glass-panel interactive rounded-2xl p-6 cursor-pointer border border-slate-200 bg-white group hover:border-blue-300 transition-all shadow-xs"
        >
          <div className="flex items-center justify-between mb-4">
            <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center group-hover:scale-105 transition-transform">
              <span className="material-symbols-outlined">assignment_turned_in</span>
            </div>
            <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200">
              Phase 3 Active
            </span>
          </div>
          <h4 className="font-headline font-bold text-base text-slate-800 mb-1">
            Licensing Application (LIC 200)
          </h4>
          <p className="text-xs text-slate-500 mb-4">
            Component I & II verified by AI Coach. Ready for CCLD Submission.
          </p>
          <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden mb-2">
            <div className="bg-blue-600 h-full w-4/5" />
          </div>
          <p className="text-[11px] text-slate-400 flex justify-between">
            <span>4 of 5 Sections Done</span>
            <span className="font-bold text-blue-600">80%</span>
          </p>
        </div>

        {/* Card 2: Student Administrator Trainees */}
        <div 
          onClick={onNavigateToStudents}
          className="glass-panel interactive rounded-2xl p-6 cursor-pointer border border-slate-200 bg-white group hover:border-blue-300 transition-all shadow-xs"
        >
          <div className="flex items-center justify-between mb-4">
            <div className="w-10 h-10 rounded-xl bg-slate-100 text-slate-800 flex items-center justify-center group-hover:scale-105 transition-transform">
              <span className="material-symbols-outlined">group</span>
            </div>
            <span className="text-xs font-bold text-blue-700 bg-blue-50 px-2.5 py-1 rounded-full border border-blue-200">
              12 Active
            </span>
          </div>
          <h4 className="font-headline font-bold text-base text-slate-800 mb-1">
            Student & Staff Training
          </h4>
          <p className="text-xs text-slate-500 mb-4">
            Track 40-hour initial certs & dementia care compliance modules.
          </p>
          <div className="flex items-center gap-2">
            <div className="flex -space-x-2">
              <div className="w-7 h-7 rounded-full bg-blue-600 text-white text-[10px] font-bold flex items-center justify-center border-2 border-white">SJ</div>
              <div className="w-7 h-7 rounded-full bg-slate-800 text-white text-[10px] font-bold flex items-center justify-center border-2 border-white">MR</div>
              <div className="w-7 h-7 rounded-full bg-emerald-600 text-white text-[10px] font-bold flex items-center justify-center border-2 border-white">KC</div>
            </div>
            <span className="text-xs text-slate-500 font-medium">+9 more enrolled</span>
          </div>
        </div>

        {/* Card 3: RCFE Curriculum & Masterclass */}
        <div 
          onClick={onNavigateToCourses}
          className="glass-panel interactive rounded-2xl p-6 cursor-pointer border border-slate-200 bg-white group hover:border-blue-300 transition-all shadow-xs"
        >
          <div className="flex items-center justify-between mb-4">
            <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center group-hover:scale-105 transition-transform">
              <span className="material-symbols-outlined">school</span>
            </div>
            <span className="text-xs font-bold text-slate-700 bg-slate-100 px-2.5 py-1 rounded-full">
              8 Courses
            </span>
          </div>
          <h4 className="font-headline font-bold text-base text-slate-800 mb-1">
            RCFE Masterclass Series
          </h4>
          <p className="text-xs text-slate-500 mb-4">
            Title 22 Mastery, Financial Proformas, & Fire Clearance Preparation.
          </p>
          <span className="text-xs font-bold text-blue-600 group-hover:underline flex items-center gap-1">
            View All Curriculum <span className="material-symbols-outlined text-sm">arrow_forward</span>
          </span>
        </div>
      </div>

      {/* FLOATING ACTION BUTTON (FAB) - Matching xpath: //button[contains(@class, 'fixed') and .//span[text()='chat_spark']] */}
      <button
        onClick={() => onNavigateToCoach()}
        title="Open Professor Lawrence AI Coach Chat"
        className="fixed bottom-8 right-8 bg-blue-600 text-white px-6 py-3 rounded-full shadow-2xl flex items-center gap-3 hover:bg-blue-700 transition-all z-50 cursor-pointer"
      >
        <span className="text-xs font-bold uppercase tracking-widest">chat_spark</span>
        <span className="w-5 h-5 bg-white text-blue-600 rounded-full flex items-center justify-center text-[10px] font-black">+</span>
      </button>
    </div>
  );
};
