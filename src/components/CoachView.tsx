import React, { useState, useEffect, useRef } from 'react';
import { ShaderBg } from './ShaderBg';
import { ParticleSystem } from './ParticleSystem';
import { ChatMessage } from '../types';

interface CoachViewProps {
  initialPrompt?: string;
  onNavigateToDashboard: () => void;
}

export const CoachView: React.FC<CoachViewProps> = ({
  initialPrompt,
  onNavigateToDashboard,
}) => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome-1',
      sender: 'assistant',
      text: "Hello John! I'm Professor Lawrence, your dedicated AI Coach for RCFE Licensing, Title 22 Compliance, and Assisted Living Business Development.\n\nHow can I guide your facility setup today?",
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      category: 'welcome',
      quickActions: [
        'Title 22 Physical Plant Specs',
        'LIC 200 Application Steps',
        'Staff 40-Hr Training Plan',
        'Resident Care Plan Generator',
      ],
    },
  ]);

  const [inputMessage, setInputMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [activeChecklist, setActiveChecklist] = useState<any | null>(null);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]);

  // Handle initial prompt passed from Dashboard
  useEffect(() => {
    if (initialPrompt && initialPrompt.trim()) {
      sendMessage(initialPrompt.trim());
    }
  }, [initialPrompt]);

  const sendMessage = async (textToSend?: string) => {
    const text = textToSend || inputMessage.trim();
    if (!text || isLoading) return;

    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      sender: 'user',
      text,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMsg]);
    if (!textToSend) setInputMessage('');
    setIsLoading(true);

    try {
      const response = await fetch('/api/coach/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: text,
          conversationHistory: messages.map((m) => ({ sender: m.sender, text: m.text })),
        }),
      });

      const data = await response.json();
      const replyText = data.reply || "I have received your request. Let me assist you with that RCFE licensing step.";

      const aiMsg: ChatMessage = {
        id: (Date.now() + 1).toString(),
        sender: 'assistant',
        text: replyText,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };

      setMessages((prev) => [...prev, aiMsg]);
    } catch (err) {
      console.error("Coach API Error:", err);
      const fallbackMsg: ChatMessage = {
        id: (Date.now() + 1).toString(),
        sender: 'assistant',
        text: "I am currently processing high volume for Title 22 compliance lookups. Here is standard guidance: For RCFE physical plant, ensure all resident bedrooms have at least 100 sq ft for single occupancy (150 sq ft for double), direct exterior exit access, and temperature control between 68°F–85°F.",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };
      setMessages((prev) => [...prev, fallbackMsg]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  const generateChecklist = async (topic: string) => {
    setIsLoading(true);
    try {
      const res = await fetch('/api/coach/checklist', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ topic }),
      });
      const data = await res.json();
      setActiveChecklist(data);

      setMessages((prev) => [
        ...prev,
        {
          id: Date.now().toString(),
          sender: 'assistant',
          text: `📋 **Generated Action Checklist for: ${topic}**\n\nI have created a 5-step compliance roadmap for your facility. Review the checklist overlay on the side!`,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        },
      ]);
    } catch (err) {
      console.error("Checklist error:", err);
    } finally {
      setIsLoading(false);
    }
  };

  const toggleSpeech = (textToSpeak: string) => {
    if (!('speechSynthesis' in window)) return;

    if (isSpeaking) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
    } else {
      const cleanText = textToSpeak.replace(/[*#_`]/g, '');
      const utterance = new SpeechSynthesisUtterance(cleanText);
      utterance.rate = 0.95;
      utterance.pitch = 1.0;
      utterance.onend = () => setIsSpeaking(false);
      utterance.onerror = () => setIsSpeaking(false);
      window.speechSynthesis.speak(utterance);
      setIsSpeaking(true);
    }
  };

  return (
    <div className="flex-1 overflow-y-auto p-4 md:p-8 space-y-6 md:space-y-8 relative bg-[#F8FAFC]">
      {/* Top Breadcrumb & Return to Dashboard Banner */}
      <div className="flex items-center justify-between bg-white p-4 rounded-2xl border border-slate-200 shadow-xs">
        <div className="flex items-center gap-3">
          <button
            onClick={onNavigateToDashboard}
            className="flex items-center gap-2 text-blue-600 hover:text-blue-700 font-semibold text-sm px-3 py-1.5 rounded-lg hover:bg-blue-50 transition-colors cursor-pointer"
          >
            <span className="material-symbols-outlined text-lg">arrow_back</span>
            Dashboard
          </button>
          <span className="text-slate-300">/</span>
          <span className="font-bold text-sm text-slate-800 flex items-center gap-1.5 font-headline">
            <span className="material-symbols-outlined text-blue-600 text-lg">psychology</span>
            Professor Lawrence AI Coach
          </span>
        </div>

        <div className="flex items-center gap-2">
          <span className="inline-flex items-center gap-1.5 bg-blue-50 text-blue-700 text-xs font-bold px-3 py-1 rounded-full border border-blue-200">
            <span className="w-2 h-2 rounded-full bg-blue-600 ai-pulse" />
            Gemini 3.6 Flash Active
          </span>
        </div>
      </div>

      {/* Main Container Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Chat Interface (3 Cols) */}
        <div className="lg:col-span-3 flex flex-col h-[720px] bg-white rounded-2xl border border-slate-200 relative overflow-hidden shadow-xs">
          <ShaderBg />
          <ParticleSystem />

          {/* Coach Header */}
          <div className="relative z-10 px-6 py-4 border-b border-slate-200 bg-white flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-slate-900 text-white flex items-center justify-center shadow-xs">
                <span className="material-symbols-outlined text-xl">smart_toy</span>
              </div>
              <div>
                <h3 className="font-headline font-bold text-base text-slate-800">
                  Professor Lawrence
                </h3>
                <p className="text-xs text-blue-600 font-medium flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-600 ai-pulse" />
                  RCFE & Assisted Living Executive Coach
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => generateChecklist("RCFE License Application (LIC 200)")}
                className="text-xs bg-blue-50 hover:bg-blue-100 text-blue-700 font-semibold px-3 py-1.5 rounded-lg border border-blue-200 transition-all flex items-center gap-1 cursor-pointer"
              >
                <span className="material-symbols-outlined text-sm">checklist</span>
                Gen Checklist
              </button>
            </div>
          </div>

          {/* Messages Feed */}
          <div className="relative z-10 flex-1 overflow-y-auto p-6 space-y-4">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex gap-3 max-w-3xl ${
                  msg.sender === 'user' ? 'ml-auto flex-row-reverse' : ''
                }`}
              >
                {msg.sender === 'assistant' ? (
                  <div className="w-8 h-8 rounded-full bg-slate-900 text-white flex items-center justify-center flex-shrink-0 shadow-2xs text-xs font-bold">
                    PL
                  </div>
                ) : (
                  <div className="w-8 h-8 rounded-full bg-blue-600 text-white flex items-center justify-center flex-shrink-0 shadow-2xs text-xs font-bold">
                    JD
                  </div>
                )}

                <div
                  className={`rounded-2xl p-4 text-xs leading-relaxed ${
                    msg.sender === 'user'
                      ? 'bg-blue-600 text-white rounded-tr-none font-medium'
                      : 'bg-slate-50 border border-slate-200 text-slate-800 rounded-tl-none'
                  }`}
                >
                  <div className="whitespace-pre-wrap">{msg.text}</div>

                  {msg.quickActions && (
                    <div className="mt-3 pt-3 border-t border-slate-200 flex flex-wrap gap-2">
                      {msg.quickActions.map((action, idx) => (
                        <button
                          key={idx}
                          onClick={() => sendMessage(`Provide a full breakdown for: ${action}`)}
                          className="text-xs bg-white hover:bg-blue-600 hover:text-white text-blue-700 font-semibold px-2.5 py-1 rounded-full border border-slate-200 transition-all cursor-pointer shadow-2xs"
                        >
                          {action}
                        </button>
                      ))}
                    </div>
                  )}

                  <div className="flex items-center justify-between mt-2 text-[10px] opacity-70">
                    <span>{msg.timestamp}</span>
                    {msg.sender === 'assistant' && (
                      <button
                        onClick={() => toggleSpeech(msg.text)}
                        title="Speak response"
                        className="hover:opacity-100 flex items-center gap-1 text-blue-600 font-bold cursor-pointer"
                      >
                        <span className="material-symbols-outlined text-xs">
                          {isSpeaking ? 'volume_off' : 'volume_up'}
                        </span>
                        {isSpeaking ? 'Stop' : 'Listen'}
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))}

            {isLoading && (
              <div className="flex gap-3 max-w-lg">
                <div className="w-8 h-8 rounded-full bg-slate-900 text-white flex items-center justify-center flex-shrink-0 text-xs font-bold ai-pulse">
                  PL
                </div>
                <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 rounded-tl-none flex items-center gap-2 text-xs text-blue-600 font-semibold">
                  <span className="w-2 h-2 rounded-full bg-blue-600 animate-bounce" />
                  <span className="w-2 h-2 rounded-full bg-blue-600 animate-bounce [animation-delay:0.2s]" />
                  <span className="w-2 h-2 rounded-full bg-blue-600 animate-bounce [animation-delay:0.4s]" />
                  Professor Lawrence is reviewing Title 22 regulation database...
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Chat Input Bar */}
          <div className="relative z-10 p-4 border-t border-slate-200 bg-white">
            <div className="relative">
              <textarea
                value={inputMessage}
                onChange={(e) => setInputMessage(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Ask Professor Lawrence about RCFE physical plant, staff training, Title 22..."
                className="w-full h-20 bg-slate-50 border border-slate-200 rounded-xl p-3 pr-28 resize-none focus:outline-none focus:border-blue-500 text-xs text-slate-800 placeholder:text-slate-400"
              />

              <div className="absolute bottom-3 right-3 flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setInputMessage("Explain Title 22 Section 87208 Resident Rights.")}
                  title="Insert Prompt Template"
                  className="p-1.5 text-slate-400 hover:text-slate-700 rounded-lg hover:bg-slate-100 transition-colors"
                >
                  <span className="material-symbols-outlined text-lg">lightbulb</span>
                </button>
                <button
                  type="button"
                  onClick={() => sendMessage()}
                  disabled={!inputMessage.trim() || isLoading}
                  className="bg-secondary text-white p-2 rounded-full hover:bg-secondary/90 transition-colors shadow-2xs disabled:opacity-50 flex items-center justify-center cursor-pointer w-8 h-8"
                >
                  <span className="material-symbols-outlined text-sm">send</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Sidebar Panel: RCFE Licensing Status & Quick Tools (1 Col) */}
        <div className="space-y-6">
          {/* Active Facility Profile Card */}
          <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-xs">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center font-bold">
                <span className="material-symbols-outlined">domain</span>
              </div>
              <div>
                <h4 className="font-bold text-sm text-slate-800">Golden Oaks Senior Care</h4>
                <p className="text-xs text-slate-400">6-Bed RCFE • San Jose, CA</p>
              </div>
            </div>

            <div className="space-y-2 pt-2 border-t border-slate-100 text-xs">
              <div className="flex justify-between">
                <span className="text-slate-400">Licensing Stage:</span>
                <span className="font-bold text-blue-600">Phase 3 Submission</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Compliance Rating:</span>
                <span className="font-bold text-emerald-600">94% Compliant</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">CCLD LPA Review:</span>
                <span className="font-bold text-blue-600">Pending Clearance</span>
              </div>
            </div>
          </div>

          {/* Quick RCFE AI Toolkit */}
          <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-xs space-y-3">
            <h4 className="font-bold text-sm text-slate-800 flex items-center gap-2">
              <span className="material-symbols-outlined text-blue-600">auto_awesome</span>
              AI RCFE Generators
            </h4>

            <button
              onClick={() => sendMessage("Generate a Title 22 Compliant Staffing Ratios schedule for a 6-bed RCFE with 2 dementia care residents.")}
              className="w-full text-left p-3 rounded-xl bg-slate-50 hover:bg-blue-50 border border-slate-200 transition-all text-xs font-semibold text-slate-800 flex items-center justify-between cursor-pointer"
            >
              <span>Staffing Schedule Builder</span>
              <span className="material-symbols-outlined text-sm text-blue-600">chevron_right</span>
            </button>

            <button
              onClick={() => sendMessage("Draft an Appraisal & Needs Assessment (LIC 625) outline for an incoming resident.")}
              className="w-full text-left p-3 rounded-xl bg-slate-50 hover:bg-blue-50 border border-slate-200 transition-all text-xs font-semibold text-slate-800 flex items-center justify-between cursor-pointer"
            >
              <span>Resident Care Plan (LIC 625)</span>
              <span className="material-symbols-outlined text-sm text-blue-600">chevron_right</span>
            </button>

            <button
              onClick={() => generateChecklist("Fire Clearance & Disaster Preparedness")}
              className="w-full text-left p-3 rounded-xl bg-slate-50 hover:bg-blue-50 border border-slate-200 transition-all text-xs font-semibold text-slate-800 flex items-center justify-between cursor-pointer"
            >
              <span>Fire Clearance Checklist</span>
              <span className="material-symbols-outlined text-sm text-blue-600">chevron_right</span>
            </button>
          </div>

          {/* Active Checklist Overlay Modal if Generated */}
          {activeChecklist && (
            <div className="bg-white rounded-2xl p-5 border border-blue-300 shadow-sm animate-fade-in-up">
              <div className="flex justify-between items-center mb-3">
                <h4 className="font-bold text-sm text-blue-700">
                  {activeChecklist.title || "Compliance Roadmap"}
                </h4>
                <button
                  onClick={() => setActiveChecklist(null)}
                  className="text-xs text-slate-400 hover:text-red-500 cursor-pointer"
                >
                  Close
                </button>
              </div>
              <p className="text-xs text-slate-600 mb-3">{activeChecklist.description}</p>
              <div className="space-y-2">
                {activeChecklist.steps?.map((step: any, idx: number) => (
                  <div key={idx} className="p-2 bg-slate-50 rounded-lg text-xs border border-slate-200">
                    <p className="font-bold text-slate-800">{idx + 1}. {step.title}</p>
                    <p className="text-[11px] text-slate-500">{step.detail}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
