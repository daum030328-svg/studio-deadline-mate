import React, { useState } from 'react';
import { 
  MapPin, Grid, Layers, Box, LayoutGrid, Presentation, 
  Plus, Trash2, Pin, CheckSquare, Square, ChevronRight, HelpCircle
} from 'lucide-react';
import { ProjectPhase, TaskItem } from '../types';

interface PhaseTaskListProps {
  phases: ProjectPhase[];
  onToggleTask: (phaseId: string, taskId: string) => void;
  onAddTask: (phaseId: string, title: string) => void;
  onDeleteTask: (phaseId: string, taskId: string) => void;
  onToggleToday: (phaseId: string, taskId: string) => void;
}

// Map icon string to Component
const getIconComponent = (iconName: string) => {
  switch (iconName) {
    case 'MapPin': return <MapPin className="w-5 h-5" />;
    case 'Grid': return <Grid className="w-5 h-5" />;
    case 'Layers': return <Layers className="w-5 h-5" />;
    case 'Box': return <Box className="w-5 h-5" />;
    case 'LayoutGrid': return <LayoutGrid className="w-5 h-5" />;
    case 'Presentation': return <Presentation className="w-5 h-5" />;
    default: return <Grid className="w-5 h-5" />;
  }
};

export default function PhaseTaskList({
  phases,
  onToggleTask,
  onAddTask,
  onDeleteTask,
  onToggleToday
}: PhaseTaskListProps) {
  const [selectedPhaseId, setSelectedPhaseId] = useState<string>('concept');
  const [newTaskTitle, setNewTaskTitle] = useState('');

  const activePhase = phases.find(p => p.id === selectedPhaseId) || phases[0];

  const handleAddTaskSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (newTaskTitle.trim() === '') return;
    onAddTask(activePhase.id, newTaskTitle.trim());
    setNewTaskTitle('');
  };

  // Calculations for each phase
  const getPhaseStats = (phase: ProjectPhase) => {
    const total = phase.tasks.length;
    const completed = phase.tasks.filter(t => t.completed).length;
    const percentage = total > 0 ? (completed / total) * 100 : 0;
    return { total, completed, percentage };
  };

  return (
    <div id="project-phases-wrapper" className="space-y-6">
      {/* 6 Phases Grid */}
      <div>
        <div className="flex justify-between items-center mb-3">
          <h2 className="text-xs font-mono uppercase tracking-widest text-[#8B7E74] flex items-center gap-2 font-bold">
            <span>01 . DESIGN MILESTONES</span>
            <span className="text-[9px] text-[#8B7E74]/60 font-semibold">| 단계별 마감 카드</span>
          </h2>
          <span className="text-[10px] font-mono text-white bg-[#1C1C1C] px-2 py-0.5 border border-[#1C1C1C] font-semibold">
            SELECT TO EDIT DETAIL
          </span>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3.5">
          {phases.map((phase) => {
            const { total, completed, percentage } = getPhaseStats(phase);
            const isSelected = phase.id === selectedPhaseId;

            return (
              <button
                key={phase.id}
                onClick={() => setSelectedPhaseId(phase.id)}
                className={`text-left p-4 rounded-none border-2 transition-all duration-300 flex flex-col justify-between h-36 select-none relative group ${
                  isSelected 
                    ? 'bg-[#1C1C1C] border-[#1C1C1C] text-white shadow-[2px_2px_0px_0px_#8B7E74] translate-y-[-2px]' 
                    : 'bg-white border-[#1C1C1C] text-[#1C1C1C] hover:bg-[#FAF9F6] shadow-[2px_2px_0px_0px_#1C1C1C]'
                }`}
              >
                {/* Visual grid numbers on back */}
                <span className={`absolute top-2 right-3 text-[10px] font-mono font-bold ${isSelected ? 'text-white/30' : 'text-[#8B7E74]/30'}`}>
                  {phase.id === 'concept' && '01'}
                  {phase.id === 'plan' && '02'}
                  {phase.id === 'section' && '03'}
                  {phase.id === 'model' && '04'}
                  {phase.id === 'panel' && '05'}
                  {phase.id === 'presentation' && '06'}
                </span>

                <div className="space-y-1">
                  <div className={`p-1.5 inline-block ${isSelected ? 'text-white bg-zinc-800 border border-zinc-700' : 'text-[#1C1C1C] bg-[#FAF9F6] border border-[#1C1C1C] group-hover:bg-[#8B7E74] group-hover:text-white'}`}>
                    {getIconComponent(phase.icon)}
                  </div>
                  <h3 className="text-xs font-sans font-bold tracking-tight mt-1 line-clamp-1">
                    {phase.title}
                  </h3>
                  <p className={`text-[9px] font-mono tracking-wider opacity-60 uppercase truncate font-bold`}>
                    {phase.titleEn}
                  </p>
                </div>

                <div className="w-full pt-2">
                  <div className="flex justify-between items-center text-[9px] font-mono mb-1">
                    <span className="font-bold">{completed}/{total} TASK</span>
                    <span className="font-bold">{Math.round(percentage)}%</span>
                  </div>
                  {/* Miniature architect scale progress line */}
                  <div className={`h-1.5 w-full ${isSelected ? 'bg-zinc-800' : 'bg-[#FAF9F6] border border-[#1C1C1C]/15'} overflow-hidden relative`}>
                    <div 
                      className={`h-full transition-all duration-300 ${isSelected ? 'bg-white' : 'bg-[#8B7E74]'}`}
                      style={{ width: `${percentage}%` }}
                    />
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Selected Phase Detail Checklist Sheet */}
      <div className="bg-white border-2 border-[#1C1C1C] rounded-none p-5 md:p-6 lg:p-7 relative bento-card-active shadow-[2px_2px_0px_0px_#1C1C1C]">
        <div className="absolute top-0 right-0 p-3 text-[10px] font-mono text-[#8B7E74]/60 tracking-wider font-bold">
          {activePhase.titleEn.toUpperCase()} SHEET
        </div>

        {/* Phase Header */}
        <div className="border-b border-[#1C1C1C] pb-4 mb-5">
          <div className="flex items-start md:items-center gap-3">
            <div className="p-2 bg-[#FAF9F6] text-[#1C1C1C] border border-[#1C1C1C]">
              {getIconComponent(activePhase.icon)}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-base font-sans font-bold text-[#1C1C1C]">
                  {activePhase.title}
                </h3>
                <span className="text-xs font-mono text-[#8B7E74] uppercase tracking-wide font-bold">
                  / {activePhase.titleEn}
                </span>
              </div>
              <p className="text-xs text-[#524C46] mt-0.5 font-sans font-medium">
                {activePhase.description}
              </p>
            </div>
          </div>
        </div>

        {/* Task Checklist list */}
        <div className="space-y-2.5">
          {activePhase.tasks.length === 0 ? (
            <div className="text-center py-8 border-2 border-dashed border-[#1C1C1C]/15 text-xs text-[#8B7E74] font-sans">
              등록된 세부 마감 태스크가 없습니다. 아래 양식에서 자유롭게 새 작업을 정의해보세요.
            </div>
          ) : (
            activePhase.tasks.map((task) => (
              <div 
                key={task.id}
                className={`group flex items-center justify-between p-3 border transition-all duration-200 ${
                  task.completed 
                    ? 'bg-[#FAF9F6]/40 border-[#1C1C1C]/20 text-zinc-400' 
                    : 'bg-white border-[#1C1C1C] text-[#1C1C1C] hover:bg-[#FAF9F6]'
                }`}
              >
                <div className="flex items-center gap-3 flex-1 mr-4">
                  {/* Checkbox button */}
                  <button
                    onClick={() => onToggleTask(activePhase.id, task.id)}
                    className="flex-shrink-0 text-[#1C1C1C] hover:text-[#8B7E74] transition-colors"
                  >
                    {task.completed ? (
                      <CheckSquare className="w-5 h-5 text-emerald-700 fill-emerald-50" />
                    ) : (
                      <Square className="w-5 h-5 text-[#8B7E74]/60" />
                    )}
                  </button>
                  
                  <span className={`text-xs md:text-sm font-sans tracking-tight transition-all duration-150 ${task.completed ? 'line-through opacity-50' : 'font-semibold'}`}>
                    {task.title}
                  </span>
                </div>

                <div className="flex items-center gap-1.5">
                  {/* Pin to Today Button */}
                  <button
                    onClick={() => onToggleToday(activePhase.id, task.id)}
                    className={`px-2.5 py-1 text-[10px] font-mono tracking-wider border rounded-none transition-all flex items-center gap-1 ${
                      task.isToday
                        ? 'bg-[#1C1C1C] border-[#1C1C1C] text-white font-bold'
                        : 'bg-[#FAF9F6] border-[#1C1C1C] text-[#1C1C1C] hover:bg-[#1C1C1C] hover:text-white hover:border-[#1C1C1C] font-semibold'
                    }`}
                    title={task.isToday ? "오늘 할 일에서 제외" : "오늘 할 일에 핀(Pin) 고정"}
                  >
                    <Pin className={`w-3 h-3 ${task.isToday ? 'fill-current' : ''}`} />
                    <span className="hidden sm:inline">{task.isToday ? 'PINNED' : 'PIN TO TODAY'}</span>
                  </button>

                  {/* Delete Task Button */}
                  <button
                    onClick={() => onDeleteTask(activePhase.id, task.id)}
                    className="p-1 text-[#1C1C1C] hover:text-red-700 hover:bg-red-50 rounded-xs transition-all duration-150"
                    title="태스크 제거"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Add New Custom Task to this Phase */}
        <form onSubmit={handleAddTaskSubmit} className="mt-4 flex items-center gap-2">
          <input
            type="text"
            value={newTaskTitle}
            onChange={(e) => setNewTaskTitle(e.target.value)}
            className="flex-1 bg-white border border-[#1C1C1C] text-xs px-3 py-2.5 text-[#1C1C1C] focus:outline-none focus:border-[#8B7E74]"
            placeholder={`+ [${activePhase.title}] 단계에 보완할 새로운 상세 일정을 입력하세요...`}
          />
          <button
            type="submit"
            className="bg-[#1C1C1C] hover:bg-[#8B7E74] text-white text-xs font-mono tracking-wider py-2.5 px-4 transition-all duration-200 uppercase flex items-center gap-1.5 flex-shrink-0 font-bold"
          >
            <Plus className="w-3.5 h-3.5" /> ADD TASK
          </button>
        </form>
      </div>
    </div>
  );
}
