import React, { useState } from 'react';
import { KnowledgeItem } from '../types';

interface KnowledgeBaseViewProps {
  onNavigateToCoachWithPrompt: (prompt: string) => void;
}

export const KnowledgeBaseView: React.FC<KnowledgeBaseViewProps> = ({
  onNavigateToCoachWithPrompt,
}) => {
  const [searchFilter, setSearchFilter] = useState('');

  const knowledgeItems: KnowledgeItem[] = [
    {
      id: 'k1',
      code: 'Title 22 § 87208',
      title: 'Resident Rights in RCFE Facilities',
      category: 'Resident Rights',
      summary: 'Mandates that all residents retain personal dignity, privacy in correspondence, right to manage personal finances, and freedom from coercive restraint.',
      keyRequirements: [
        'Written copy of rights provided at admission',
        'Grievance procedure posted in common areas',
        'Private telephone access available at all hours',
      ],
    },
    {
      id: 'k2',
      code: 'Title 22 § 87303',
      title: 'Staffing Requirements & Ratios',
      category: 'Staffing',
      summary: 'Requires sufficient qualified personnel on duty at all times to ensure resident safety, care, supervision, and emergency response.',
      keyRequirements: [
        'Minimum 1 CPR & First-Aid certified staff on duty 24/7',
        '40-Hour initial training before direct resident care',
        '20-Hour annual continuing education for all caregivers',
      ],
    },
    {
      id: 'k3',
      code: 'Title 22 § 87465',
      title: 'Central Storage of Medications',
      category: 'Medication',
      summary: 'Regulates locked storage, temperature controls for refrigerated meds, and strict recording on Centrally Stored Medication Record (LIC 622).',
      keyRequirements: [
        'Locked cabinet or room restricted to authorized staff',
        'PRN medications require written physician orders',
        'Immediate notification of medication errors to MD and LPA',
      ],
    },
    {
      id: 'k4',
      code: 'Title 22 § 87307',
      title: 'Physical Plant & Bedroom Specifications',
      category: 'Physical Plant',
      summary: 'Sets physical building standards for 6-bed and large facilities including egress, grab bars, call systems, and square footage.',
      keyRequirements: [
        '100 sq ft minimum for single bedrooms, 150 sq ft for double',
        'HVAC maintaining 68°F–85°F at all times',
        'Audible alarm on all exterior doors for dementia care',
      ],
    },
  ];

  const filtered = knowledgeItems.filter(
    (item) =>
      item.title.toLowerCase().includes(searchFilter.toLowerCase()) ||
      item.code.toLowerCase().includes(searchFilter.toLowerCase()) ||
      item.category.toLowerCase().includes(searchFilter.toLowerCase()) ||
      item.summary.toLowerCase().includes(searchFilter.toLowerCase())
  );

  return (
    <div className="flex-1 overflow-y-auto p-4 md:p-8 space-y-6 bg-[#f7f9fb]">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="font-headline text-2xl font-bold text-[#191c1e]">
            AI RCFE & Title 22 Knowledge Base
          </h2>
          <p className="text-sm text-[#424656]">
            Instant regulatory lookup powered by CDSS Community Care Licensing Division guidelines.
          </p>
        </div>

        {/* Search */}
        <div className="relative w-full max-w-sm">
          <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-[#737687]">
            search
          </span>
          <input
            type="text"
            value={searchFilter}
            onChange={(e) => setSearchFilter(e.target.value)}
            placeholder="Search regulations (e.g. § 87208)..."
            className="w-full pl-10 pr-4 py-2 bg-white border border-[#c2c6d8] rounded-full text-sm text-[#191c1e] focus:outline-none focus:border-[#004dcd]"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filtered.map((item) => (
          <div
            key={item.id}
            className="glass-panel rounded-2xl p-6 border border-[#c2c6d8]/30 flex flex-col justify-between hover:border-[#6b38d4]/40 transition-all"
          >
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-bold font-mono text-[#004dcd] bg-[#0a63ff]/10 px-3 py-1 rounded-md">
                  {item.code}
                </span>
                <span className="text-xs font-bold text-[#6b38d4] bg-[#8455ef]/10 px-3 py-1 rounded-full">
                  {item.category}
                </span>
              </div>

              <h3 className="font-headline font-bold text-base text-[#191c1e] mb-2">
                {item.title}
              </h3>

              <p className="text-xs text-[#424656] mb-4 leading-relaxed">
                {item.summary}
              </p>

              <div className="bg-white/80 p-3 rounded-xl border border-[#c2c6d8]/30 mb-4">
                <p className="text-[11px] font-bold text-[#191c1e] mb-1.5 uppercase tracking-wider">
                  Key Mandates:
                </p>
                <ul className="space-y-1 text-xs text-[#424656] list-disc list-inside">
                  {item.keyRequirements.map((req, idx) => (
                    <li key={idx}>{req}</li>
                  ))}
                </ul>
              </div>
            </div>

            <button
              onClick={() =>
                onNavigateToCoachWithPrompt(
                  `Explain regulation ${item.code} (${item.title}) in detail with real-world RCFE licensing inspection audit tips.`
                )
              }
              className="text-xs font-bold text-[#6b38d4] hover:underline flex items-center gap-1 self-start cursor-pointer"
            >
              <span className="material-symbols-outlined text-sm">psychology</span>
              Ask Professor Lawrence About This Regulation
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};
