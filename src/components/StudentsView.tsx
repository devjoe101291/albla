import React, { useState } from 'react';
import { StudentRecord } from '../types';

interface StudentsViewProps {
  onNavigateToCoachWithPrompt: (prompt: string) => void;
}

export const StudentsView: React.FC<StudentsViewProps> = ({ onNavigateToCoachWithPrompt }) => {
  const [students] = useState<StudentRecord[]>([
    {
      id: '1',
      name: 'Sarah Jenkins',
      email: 'sarah.j@goldenoaks.com',
      facilityName: 'Golden Oaks Senior Living',
      stage: 'Title 22 Admin Certification',
      progressPercent: 88,
      aiScore: 94,
      status: 'Active',
      lastActive: '2 mins ago',
    },
    {
      id: '2',
      name: 'Michael Rodriguez',
      email: 'm.rodriguez@sunshineretirement.com',
      facilityName: 'Sunshine Care Home',
      stage: 'Physical Plant Inspection Prep',
      progressPercent: 62,
      aiScore: 89,
      status: 'Active',
      lastActive: '1 hour ago',
    },
    {
      id: '3',
      name: 'Karen Chen',
      email: 'kchen@bayviewrcfe.com',
      facilityName: 'Bayview Assisted Living',
      stage: 'LIC 200 Final Audit',
      progressPercent: 95,
      aiScore: 97,
      status: 'Licensed',
      lastActive: '3 hours ago',
    },
    {
      id: '4',
      name: 'David Vance',
      email: 'dvance@pineseniorcare.org',
      facilityName: 'Pine Crest Assisted Care',
      stage: '40-Hour Staff Training',
      progressPercent: 40,
      aiScore: 78,
      status: 'Action Needed',
      lastActive: 'Yesterday',
    },
  ]);

  return (
    <div className="flex-1 overflow-y-auto p-4 md:p-8 space-y-6 bg-[#f7f9fb]">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="font-headline text-2xl font-bold text-[#191c1e]">
            Students & Staff Certification
          </h2>
          <p className="text-sm text-[#424656]">
            Manage RCFE administrator candidates, staff training records, and CDSS compliance progress.
          </p>
        </div>

        <button
          onClick={() => onNavigateToCoachWithPrompt("Generate a 40-hour staff training compliance syllabus for new RCFE caregivers.")}
          className="bg-[#004dcd] hover:bg-[#0a63ff] text-white px-4 py-2.5 rounded-xl font-semibold text-sm shadow-md transition-all flex items-center gap-2 self-start"
        >
          <span className="material-symbols-outlined text-lg">school</span>
          Generate Training Plan
        </button>
      </div>

      {/* Student List Table */}
      <div className="glass-panel rounded-2xl border border-[#c2c6d8]/30 overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm text-[#191c1e]">
            <thead className="bg-[#e0e3e5]/60 text-xs font-bold text-[#737687] uppercase border-b border-[#c2c6d8]/30">
              <tr>
                <th className="py-4 px-6">Student / Administrator</th>
                <th className="py-4 px-6">Facility Name</th>
                <th className="py-4 px-6">Course Stage</th>
                <th className="py-4 px-6">Progress</th>
                <th className="py-4 px-6">AI Score</th>
                <th className="py-4 px-6">Status</th>
                <th className="py-4 px-6 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#c2c6d8]/20 bg-white/70">
              {students.map((student) => (
                <tr key={student.id} className="hover:bg-white transition-colors">
                  <td className="py-4 px-6">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-full bg-[#0a63ff]/10 text-[#004dcd] font-bold flex items-center justify-center text-xs">
                        {student.name.split(' ').map(n => n[0]).join('')}
                      </div>
                      <div>
                        <p className="font-bold text-[#191c1e]">{student.name}</p>
                        <p className="text-xs text-[#737687]">{student.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="py-4 px-6 font-medium text-[#424656]">{student.facilityName}</td>
                  <td className="py-4 px-6 font-semibold text-[#004dcd]">{student.stage}</td>
                  <td className="py-4 px-6">
                    <div className="flex items-center gap-2">
                      <div className="w-24 h-2 bg-[#e0e3e5] rounded-full overflow-hidden">
                        <div
                          className="bg-[#004dcd] h-full"
                          style={{ width: `${student.progressPercent}%` }}
                        />
                      </div>
                      <span className="text-xs font-bold">{student.progressPercent}%</span>
                    </div>
                  </td>
                  <td className="py-4 px-6">
                    <span className="font-bold text-[#6b38d4] flex items-center gap-1">
                      <span className="material-symbols-outlined text-base">psychology</span>
                      {student.aiScore}
                    </span>
                  </td>
                  <td className="py-4 px-6">
                    <span
                      className={`px-2.5 py-1 rounded-full text-xs font-bold ${
                        student.status === 'Licensed'
                          ? 'bg-[#d4ffe5] text-[#006444]'
                          : student.status === 'Active'
                          ? 'bg-[#dbe1ff] text-[#004dcd]'
                          : 'bg-[#ffdad6] text-[#93000a]'
                      }`}
                    >
                      {student.status}
                    </span>
                  </td>
                  <td className="py-4 px-6 text-right">
                    <button
                      onClick={() =>
                        onNavigateToCoachWithPrompt(
                          `Review progress and provide coaching feedback for student ${student.name} at ${student.facilityName} currently in stage: ${student.stage}.`
                        )
                      }
                      className="text-xs text-[#6b38d4] font-bold hover:underline flex items-center gap-1 ml-auto"
                    >
                      <span className="material-symbols-outlined text-sm">chat</span>
                      Coach AI
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
