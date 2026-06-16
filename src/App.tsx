import React, { useState, useEffect } from 'react';
import { 
  ProjectPhase, TaskItem, PreSubmissionItem, SavedState 
} from './types';
import { 
  getInitialSavedState, saveStateToLocalStorage 
} from './data/defaultData';
import DDaySection from './components/DDaySection';
import TodayAgenda from './components/TodayAgenda';
import PhaseTaskList from './components/PhaseTaskList';
import PreSubmissionPrep from './components/PreSubmissionPrep';
import ScaleCalculator from './components/ScaleCalculator';
import TutorFeedback, { CritiqueNote } from './components/TutorFeedback';
import { Info, HelpCircle, Layers, Clipboard, ShieldAlert, Check } from 'lucide-react';

const DEFAULT_CRITIQUE_NOTES: CritiqueNote[] = [
  {
    id: 'crit-def1',
    tutorName: '정우남 교수님 (디자인스튜디오)',
    date: '2026-06-12',
    content: '코어(엘리베이터/비상계단)가 북쪽 모퉁이에만 너무 치우쳐 있어 전관 피난 안전 거리가 나오지 않습니다. 1층 보행가로 및 선큰 입구 레벨과의 간섭을 고려하고 기둥 구조 모듈을 전면 재검토하세요.',
    isAddressed: false,
    priority: 'high'
  },
  {
    id: 'crit-def2',
    tutorName: '신주혜 튜터 (단면 크리틱)',
    date: '2026-06-15',
    content: '단면상 3층 대강당의 천장고가 기능 면적 대비 다소 낮게 설정되어 답답해 보입니다. 커튼월 프레임 두께를 최소화하고 보 하부 배관 공간 레이아웃을 정합하여 최저 천장고를 4.2m 이상으로 끌어올리세요.',
    isAddressed: true,
    priority: 'normal'
  }
];

export default function App() {
  const [state, setState] = useState<SavedState>(() => getInitialSavedState());
  const [critiqueNotes, setCritiqueNotes] = useState<CritiqueNote[]>(() => {
    try {
      const saved = localStorage.getItem('studio_deadline_mate_critiques');
      if (saved) {
        return JSON.parse(saved);
      }
    } catch (e) {
      console.error('Failed to parse critique notes:', e);
    }
    return DEFAULT_CRITIQUE_NOTES;
  });

  // Keep state saved in localStorage on any change
  useEffect(() => {
    saveStateToLocalStorage(state);
  }, [state]);

  useEffect(() => {
    try {
      localStorage.setItem('studio_deadline_mate_critiques', JSON.stringify(critiqueNotes));
    } catch (e) {
      console.error('Failed to save critiques:', e);
    }
  }, [critiqueNotes]);

  // Handler: Update deadline dates & project title
  const handleUpdateDeadline = (projectName: string, deadlineDate: string) => {
    setState(prev => ({
      ...prev,
      projectName,
      deadlineDate
    }));
  };

  // Handler: Check off standard task inside specific project phase
  const handleToggleTask = (phaseId: string, taskId: string) => {
    setState(prev => {
      const updatedPhases = prev.phases.map(phase => {
        if (phase.id === phaseId) {
          return {
            ...phase,
            tasks: phase.tasks.map(task => {
              if (task.id === taskId) {
                return { ...task, completed: !task.completed };
              }
              return task;
            })
          };
        }
        return phase;
      });
      return { ...prev, phases: updatedPhases };
    });
  };

  // Handler: Add custom subtask to a phase
  const handleAddTask = (phaseId: string, title: string) => {
    const newTask: TaskItem = {
      id: `task-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`,
      title,
      completed: false,
      isToday: false
    };

    setState(prev => {
      const updatedPhases = prev.phases.map(phase => {
        if (phase.id === phaseId) {
          return {
            ...phase,
            tasks: [...phase.tasks, newTask]
          };
        }
        return phase;
      });
      return { ...prev, phases: updatedPhases };
    });
  };

  // Handler: Delete specific subtask
  const handleDeleteTask = (phaseId: string, taskId: string) => {
    setState(prev => {
      const updatedPhases = prev.phases.map(phase => {
        if (phase.id === phaseId) {
          return {
            ...phase,
            tasks: phase.tasks.filter(t => t.id !== taskId)
          };
        }
        return phase;
      });
      return { ...prev, phases: updatedPhases };
    });
  };

  // Handler: Toggle Pinned on Phase task
  const handleToggleToday = (phaseId: string, taskId: string) => {
    setState(prev => {
      const updatedPhases = prev.phases.map(phase => {
        if (phase.id === phaseId) {
          return {
            ...phase,
            tasks: phase.tasks.map(task => {
              if (task.id === taskId) {
                return { ...task, isToday: !task.isToday };
              }
              return task;
            })
          };
        }
        return phase;
      });
      return { ...prev, phases: updatedPhases };
    });
  };

  // Handler: Toggle custom quick to-do for today
  const handleToggleCustomTodayTask = (taskId: string) => {
    setState(prev => ({
      ...prev,
      customTodayTasks: prev.customTodayTasks.map(t => {
        if (t.id === taskId) {
          return { ...t, completed: !t.completed };
        }
        return t;
      })
    }));
  };

  // Handler: Add custom quick to-do
  const handleAddCustomTodayTask = (title: string) => {
    const newTask: TaskItem = {
      id: `quick-${Date.now()}`,
      title,
      completed: false,
      isToday: true
    };
    setState(prev => ({
      ...prev,
      customTodayTasks: [...prev.customTodayTasks, newTask]
    }));
  };

  // Handler: Delete custom quick to-do
  const handleDeleteCustomTodayTask = (taskId: string) => {
    setState(prev => ({
      ...prev,
      customTodayTasks: prev.customTodayTasks.filter(t => t.id !== taskId)
    }));
  };

  // Handler: Unpin Today Task from the Today board
  const handleUnpinPinnedTask = (phaseId: string, taskId: string) => {
    handleToggleToday(phaseId, taskId);
  };

  // Handler: Toggle pre-submission verification checklists
  const handleTogglePreSubmissionItem = (id: string) => {
    setState(prev => ({
      ...prev,
      preSubmission: prev.preSubmission.map(item => {
        if (item.id === id) {
          return { ...item, completed: !item.completed };
        }
        return item;
      })
    }));
  };

  // Handler: Add custom entry to pre-submission checklist
  const handleAddPreSubmissionItem = (category: 'printing' | 'model' | 'presentation', title: string, description: string) => {
    const newItem: PreSubmissionItem = {
      id: `pre-${Date.now()}`,
      category,
      title,
      description,
      completed: false
    };
    setState(prev => ({
      ...prev,
      preSubmission: [...prev.preSubmission, newItem]
    }));
  };

  // Handler: Delete custom item in pre-submission checklist
  const handleDeletePreSubmissionItem = (id: string) => {
    setState(prev => ({
      ...prev,
      preSubmission: prev.preSubmission.filter(item => item.id !== id)
    }));
  };

  // Critique Note Handlers
  const handleAddCritiqueNote = (note: Omit<CritiqueNote, 'id' | 'date'>) => {
    const todayStr = new Date().toISOString().slice(0, 10);
    const newNote: CritiqueNote = {
      ...note,
      id: `crit-${Date.now()}`,
      date: todayStr
    };
    setCritiqueNotes(prev => [newNote, ...prev]);
  };

  const handleToggleCritiqueNoteAddressed = (id: string) => {
    setCritiqueNotes(prev => prev.map(note => {
      if (note.id === id) {
        return { ...note, isAddressed: !note.isAddressed };
      }
      return note;
    }));
  };

  const handleDeleteCritiqueNote = (id: string) => {
    setCritiqueNotes(prev => prev.filter(note => note.id !== id));
  };

  // Extract all currently pinned tasks from milestones for the "TodayAgenda"
  const getPinnedTasksForToday = () => {
    const pinned: { phaseId: string; phaseTitle: string; task: TaskItem }[] = [];
    state.phases.forEach(phase => {
      phase.tasks.forEach(task => {
        if (task.isToday) {
          pinned.push({
            phaseId: phase.id,
            phaseTitle: phase.title,
            task
          });
        }
      });
    });
    return pinned;
  };

  // Calculate global completed vs total tasks progress
  const getGlobalStats = () => {
    let total = 0;
    let completed = 0;

    state.phases.forEach(p => {
      total += p.tasks.length;
      completed += p.tasks.filter(t => t.completed).length;
    });

    state.preSubmission.forEach(item => {
      total += 1;
      if (item.completed) completed += 1;
    });

    const percent = total > 0 ? (completed / total) * 100 : 0;
    return { total, completed, percent };
  };

  const globalStats = getGlobalStats();

  const pinnedTasksToday = getPinnedTasksForToday();

  return (
    <div className="min-h-screen bg-[#FAF9F6] bg-dot-matrix text-[#1C1C1C] flex flex-col antialiased">
      
      {/* 1. Header */}
      <header className="border-b-2 border-[#1C1C1C] bg-white sticky top-0 z-50 transition-all">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            
            {/* Title / Brand */}
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <div className="w-2.5 h-2.5 bg-[#1C1C1C]"></div>
                <span className="font-sans font-black text-sm tracking-widest text-[#1C1C1C]">
                  STUDIO DEADLINE MATE
                </span>
                <span className="px-1.5 py-0.2 bg-[#8B7E74] text-white text-[8px] font-mono tracking-widest border border-[#1C1C1C] font-bold">v1.2</span>
              </div>
              <h2 className="text-[10px] sm:text-xs font-mono tracking-widest text-[#8B7E74] font-bold leading-none">
                건축학과 학생을 위한 원스톱 설계 마감 관리 시트
              </h2>
            </div>

            {/* Live studio properties ledger */}
            <div className="flex flex-wrap items-center gap-x-5 gap-y-1 text-[9.5px] font-mono text-[#1C1C1C] border-t md:border-t-0 pt-2.5 md:pt-0 border-[#1C1C1C]/15">
              <div className="flex items-center gap-1.5 font-bold">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 animate-pulse"></span>
                <span>STATUS: DESIGN-MODE</span>
              </div>
              <span className="text-[#1C1C1C]/30 font-bold">|</span>
              <div className="font-bold">
                <span>USER: ARCH.STUDITOR</span>
              </div>
              <span className="text-[#1C1C1C]/30 font-bold">|</span>
              <div className="flex items-center gap-1 font-bold">
                <span>STORAGE:</span>
                <span className="text-[#8B7E74]">SECURE LOCAL</span>
              </div>
            </div>

          </div>
        </div>
      </header>

      {/* Main Container Layout */}
      <main className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-6 md:py-8 space-y-7 md:space-y-10">
        
        {/* Row 1: Interactive D-Day & Progress Banner */}
        <DDaySection 
          projectName={state.projectName}
          deadlineDate={state.deadlineDate}
          onUpdate={handleUpdateDeadline}
          totalProgress={globalStats.percent}
        />

        {/* Row 2: Today's Focus workspace + Scale Calculator */}
        <div className="space-y-3">
          <h2 className="text-xs font-mono uppercase tracking-widest text-[#8B7E74] font-bold">
            00 . STUDIO WORKBENCH_
          </h2>
          
          <div className="grid grid-cols-1 xl:grid-cols-4 gap-6 items-start">
            <div className="xl:col-span-3">
              <TodayAgenda 
                pinnedTasks={pinnedTasksToday}
                customTodayTasks={state.customTodayTasks}
                onTogglePinnedTask={handleToggleTask}
                onToggleCustomTask={handleToggleCustomTodayTask}
                onAddCustomTask={handleAddCustomTodayTask}
                onDeleteCustomTask={handleDeleteCustomTodayTask}
                onUnpinPinnedTask={handleUnpinPinnedTask}
              />
            </div>
            
            <div className="xl:col-span-1 h-full">
              <ScaleCalculator />
            </div>
          </div>
        </div>

        {/* Row 3: Design Milestones Task Cards */}
        <PhaseTaskList 
          phases={state.phases}
          onToggleTask={handleToggleTask}
          onAddTask={handleAddTask}
          onDeleteTask={handleDeleteTask}
          onToggleToday={handleToggleToday}
        />

        {/* Row 4: Tutor Desk Critics & Feedback Ledger */}
        <TutorFeedback 
          notes={critiqueNotes}
          onAddNote={handleAddCritiqueNote}
          onToggleNoteAddressed={handleToggleCritiqueNoteAddressed}
          onDeleteNote={handleDeleteCritiqueNote}
        />

        {/* Row 5: Printing, Models, and Pre-Submission audits */}
        <PreSubmissionPrep 
          items={state.preSubmission}
          onToggleItem={handleTogglePreSubmissionItem}
          onAddItem={handleAddPreSubmissionItem}
          onDeleteItem={handleDeletePreSubmissionItem}
        />

      </main>

      {/* Footer */}
      <footer className="border-t-2 border-[#1C1C1C] bg-white py-8 mt-12 text-center text-xs text-[#1C1C1C] font-mono space-y-2">
        <div className="flex items-center justify-center gap-1">
          <div className="w-2.5 h-2.5 bg-[#1C1C1C]"></div>
          <span className="font-sans font-bold text-[#1C1C1C]">Studio Deadline Mate</span>
        </div>
        <p className="max-w-md mx-auto px-4 font-sans text-xs leading-normal font-semibold text-[#524C46]">
          "건축가의 사명은 형태를 조각하는 것이 아닌, 시간과 기억이 거주할 구조적 디테일을 마련하는 일이다."
        </p>
        <p className="text-[10px] text-[#8B7E74] font-bold">
          &copy; 1:1 Scale Studio Companion. Ready to render.
        </p>
      </footer>

    </div>
  );
}
