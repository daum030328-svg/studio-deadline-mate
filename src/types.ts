export interface TaskItem {
  id: string;
  title: string;
  completed: boolean;
  isToday: boolean;
  notes?: string;
}

export interface ProjectPhase {
  id: 'concept' | 'plan' | 'section' | 'model' | 'panel' | 'presentation';
  title: string;
  titleEn: string;
  description: string;
  icon: string; // lucide icon name
  tasks: TaskItem[];
}

export interface PreSubmissionItem {
  id: string;
  category: 'printing' | 'model' | 'presentation';
  title: string;
  description: string;
  completed: boolean;
}

export interface SavedState {
  projectName: string;
  deadlineDate: string; // ISO string or date input format YYYY-MM-DDTHH:mm
  phases: ProjectPhase[];
  preSubmission: PreSubmissionItem[];
  customTodayTasks: TaskItem[];
}
