import React from 'react';
import { CourseModule } from '../types';

interface CoursesViewProps {
  onNavigateToCoachWithPrompt: (prompt: string) => void;
}

export const CoursesView: React.FC<CoursesViewProps> = ({ onNavigateToCoachWithPrompt }) => {
  const courses: CourseModule[] = [
    {
      id: 'c1',
      title: 'California Title 22 RCFE Regulations Masterclass',
      category: 'Compliance & Legal',
      duration: '15 Hours',
      lessonsCount: 12,
      completionRate: 85,
      description: 'In-depth breakdown of CCLD standards, resident rights, physical plant specs, and administrator duties.',
      icon: 'gavel',
    },
    {
      id: 'c2',
      title: 'RCFE Application Mastery (LIC 200 & Plan of Operation)',
      category: 'Licensing',
      duration: '10 Hours',
      lessonsCount: 8,
      completionRate: 90,
      description: 'Step-by-step guidance on writing Component I, II, & III of your facility plan of operation.',
      icon: 'assignment',
    },
    {
      id: 'c3',
      title: 'Medication Assistance & PRN Audit Protocols',
      category: 'Healthcare',
      duration: '8 Hours',
      lessonsCount: 6,
      completionRate: 75,
      description: 'Centrally stored medication rules, Centrally Stored Medication Record (LIC 622) management, and MAR audits.',
      icon: 'medication',
    },
    {
      id: 'c4',
      title: 'Dementia Care & Hospice Waiver Approvals',
      category: 'Specialized Care',
      duration: '12 Hours',
      lessonsCount: 10,
      completionRate: 60,
      description: 'Obtaining CCLD dementia and hospice waivers, secure physical plant modifications, and staff training.',
      icon: 'psychology',
    },
  ];

  return (
    <div className="flex-1 overflow-y-auto p-4 md:p-8 space-y-6 bg-[#f7f9fb]">
      <div>
        <h2 className="font-headline text-2xl font-bold text-[#191c1e]">
          RCFE Administrator Curriculum
        </h2>
        <p className="text-sm text-[#424656]">
          Interactive masterclasses backed by Professor Lawrence AI Coach for real-time clarification and exam prep.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {courses.map((course) => (
          <div
            key={course.id}
            className="glass-panel rounded-2xl p-6 border border-[#c2c6d8]/30 flex flex-col justify-between hover:shadow-md transition-all"
          >
            <div>
              <div className="flex items-center justify-between mb-4">
                <div className="w-11 h-11 rounded-xl bg-[#0a63ff]/10 text-[#004dcd] flex items-center justify-center font-bold">
                  <span className="material-symbols-outlined text-2xl">{course.icon}</span>
                </div>
                <span className="text-xs font-bold text-[#6b38d4] bg-[#8455ef]/10 px-3 py-1 rounded-full">
                  {course.category}
                </span>
              </div>

              <h3 className="font-headline font-bold text-lg text-[#191c1e] mb-2">
                {course.title}
              </h3>
              <p className="text-xs text-[#424656] mb-4 leading-relaxed">
                {course.description}
              </p>
            </div>

            <div className="pt-4 border-t border-[#c2c6d8]/20 flex items-center justify-between">
              <span className="text-xs text-[#737687] font-medium flex items-center gap-2">
                <span className="material-symbols-outlined text-sm">schedule</span>
                {course.duration} • {course.lessonsCount} Modules
              </span>

              <button
                onClick={() =>
                  onNavigateToCoachWithPrompt(
                    `Start tutoring session for course: ${course.title}. What are the top 3 key compliance rules I must master?`
                  )
                }
                className="bg-[#004dcd] hover:bg-[#0a63ff] text-white text-xs font-semibold px-3.5 py-2 rounded-lg transition-colors flex items-center gap-1 cursor-pointer"
              >
                Start AI Study Session
                <span className="material-symbols-outlined text-sm">arrow_forward</span>
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
