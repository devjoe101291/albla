export type ScreenType = 'dashboard' | 'coach' | 'students' | 'courses' | 'knowledge' | 'settings' | 'support';

export interface ChatMessage {
  id: string;
  sender: 'user' | 'assistant';
  text: string;
  timestamp: string;
  category?: string;
  quickActions?: string[];
}

export interface StudentRecord {
  id: string;
  name: string;
  email: string;
  facilityName: string;
  stage: string;
  progressPercent: number;
  aiScore: number;
  status: 'Active' | 'Under Review' | 'Licensed' | 'Action Needed';
  lastActive: string;
}

export interface CourseModule {
  id: string;
  title: string;
  category: string;
  duration: string;
  lessonsCount: number;
  completionRate: number;
  description: string;
  icon: string;
}

export interface KnowledgeItem {
  id: string;
  code: string;
  title: string;
  category: 'Title 22' | 'Physical Plant' | 'Medication' | 'Staffing' | 'Resident Rights';
  summary: string;
  keyRequirements: string[];
}
