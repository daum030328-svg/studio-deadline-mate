import React, { useState } from 'react';
import { TaskItem } from '../types';
import { 
  Pin, Sparkles, Plus, Trash2, Calendar, CheckSquare, Square, Check, RefreshCw 
} from 'lucide-react';

interface TodayAgendaProps {
  pinnedTasks: { phaseId: string; phaseTitle: string; task: TaskItem }[];
  customTodayTasks: TaskItem[];
  onTogglePinnedTask: (phaseId: string, taskId: string) => void;
  onToggleCustomTask: (taskId: string) => void;
  onAddCustomTask: (title: string) => void;
  onDeleteCustomTask: (taskId: string) => void;
  onUnpinPinnedTask: (phaseId: string, taskId: string) => void;
}

const ARCHITECT_QUOTES = [
  {
    quote: "Less is more.",
    author: "Ludwig Mies van der Rohe",
    meaning: "덜어냄으로써 완성되는 미니멀리즘 설계. 오늘 도면에 불필요하게 겹친 선들을 정리하고 핵심적인 디테일에 집중해 보세요."
  },
  {
    quote: "God is in the details.",
    author: "Ludwig Mies van der Rohe",
    meaning: "디테일이 없는 거대한 콘셉트는 공허할 뿐입니다. 모형 전립 부위 접합선의 유격이나 계단 안전 난간 수치 등 작고 미세한 것들을 세심히 체크하세요."
  },
  {
    quote: "Architecture is the learned game, correct and magnificent, of forms assembled in the light.",
    author: "Le Corbusier",
    meaning: "모든 기하학은 종국에 '빛' 아래에서 진가를 증명합니다. 렌더링 뷰를 잡거나 패널 배치를 할 때 도면의 명암과 대비가 충분히 조화로운지 검토하세요."
  },
  {
    quote: "Architecture should speak of its time and place, but yearn for timelessness.",
    author: "Frank Gehry",
    meaning: "좋은 대지 분석은 시대를 초월하는 영속적 가치를 지닙니다. 오늘 작업하는 대지의 장소적 특성이 콘셉트 스테이트먼트에 반영되어 있나요?"
  },
  {
    quote: "Design is not just what it looks like and feels like. Design is how it works.",
    author: "Steve Jobs",
    meaning: "진정한 마스터피스는 설계의 조형미뿐만 아니라, 스페이스 프로그램의 동선과 배치가 실제로 제대로 유용하게 돌아갈 때 완성됩니다."
  },
  {
    quote: "Simplicity is the ultimate sophistication.",
    author: "Leonardo da Vinci",
    meaning: "가장 복잡하고 영리한 해결책은 아이러니하게도 최고의 단순화를 거쳤을 때 완연히 드러납니다."
  }
];

export default function TodayAgenda({
  pinnedTasks,
  customTodayTasks,
  onTogglePinnedTask,
  onToggleCustomTask,
  onAddCustomTask,
  onDeleteCustomTask,
  onUnpinPinnedTask
}: TodayAgendaProps) {
  const [newCustomTitle, setNewCustomTitle] = useState('');
  const [quoteIndex, setQuoteIndex] = useState(0);

  const rotateQuote = () => {
    setQuoteIndex((prev) => (prev + 1) % ARCHITECT_QUOTES.length);
  };

  const handleCustomSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (newCustomTitle.trim() === '') return;
    onAddCustomTask(newCustomTitle.trim());
    setNewCustomTitle('');
  };

  const selectedQuote = ARCHITECT_QUOTES[quoteIndex];

  // Stats for Today
  const totalTodayCount = pinnedTasks.length + customTodayTasks.length;
  const completedTodayCount = 
    pinnedTasks.filter(p => p.task.completed).length + 
    customTodayTasks.filter(c => c.completed).length;

  return (
    <div id="today-agenda-workflow" className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      
      {/* Today Checklist (Left columns) */}
      <div className="lg:col-span-2 bg-white border-2 border-[#1C1C1C] p-5 md:p-6 bg-dot-matrix relative bento-card-active shadow-[2px_2px_0px_0px_#1C1C1C]">
        <div className="flex justify-between items-center border-b border-[#1C1C1C] pb-3 mb-5">
          <div className="flex items-center gap-2">
            <div className="p-1 px-1.5 bg-[#1C1C1C] text-white">
              <Calendar className="w-4 h-4" />
            </div>
            <div>
              <h2 className="text-sm font-sans font-bold text-[#1C1C1C]">오늘 마감 전 집중 태스크</h2>
              <p className="text-[10px] text-[#8B7E74] font-mono">TODAY'S SPECIAL AGENDA</p>
            </div>
          </div>
          <span className="text-[10px] font-mono text-white bg-[#1C1C1C] px-2.5 py-0.5 border border-[#1C1C1C]">
            {completedTodayCount} / {totalTodayCount} ACCUMULATED
          </span>
        </div>

        {totalTodayCount === 0 ? (
          <div className="text-center py-12 border-2 border-dashed border-[#1C1C1C]/20 text-xs text-[#8B7E74] bg-[#FAF9F6]/80">
            <p className="font-sans font-semibold text-[#1C1C1C]">오늘 지정된 집중 마감 대상 품목이 없습니다.</p>
            <p className="text-[10px] font-mono mt-1 opacity-75 max-w-md mx-auto leading-normal">
              상단의 [단계별 마감 카드]에서 "PIN TO TODAY" 버튼을 누르거나 아래 양식으로 오늘의 스터디 및 준비물을 작성해 보세요.
            </p>
          </div>
        ) : (
          <div className="space-y-2.5 mb-6 max-h-[380px] overflow-y-auto pr-1">
            
            {/* 1. Pinned Phase Tasks */}
            {pinnedTasks.map(({ phaseId, phaseTitle, task }) => (
              <div 
                key={`${phaseId}-${task.id}`}
                className="flex items-center justify-between p-3 bg-white border border-[#1C1C1C] hover:border-[#8B7E74] transition-colors"
              >
                <div className="flex items-center gap-3 flex-1 min-w-0 mr-4">
                  <button 
                    onClick={() => onTogglePinnedTask(phaseId, task.id)}
                    className="flex-shrink-0 text-[#1C1C1C] hover:text-[#8B7E74]"
                  >
                    {task.completed ? (
                      <CheckSquare className="w-5 h-5 text-emerald-700 fill-emerald-50" />
                    ) : (
                      <Square className="w-5 h-5 text-[#8B7E74]/60" />
                    )}
                  </button>
                  <div className="truncate">
                    <span className="inline-block text-[9px] font-mono uppercase text-white bg-[#1C1C1C] px-1.5 py-0.2 border border-[#1C1C1C] mr-2">
                      {phaseTitle}
                    </span>
                    <p className={`inline text-xs md:text-sm font-sans tracking-tight ${task.completed ? 'line-through text-zinc-400 opacity-60' : 'text-[#1C1C1C] font-semibold'}`}>
                      {task.title}
                    </p>
                  </div>
                </div>

                <button 
                  onClick={() => onUnpinPinnedTask(phaseId, task.id)}
                  className="p-1.5 text-zinc-400 hover:text-[#1C1C1C] transition-colors"
                  title="오늘 할 일에서 제거"
                >
                  <Pin className="w-3.5 h-3.5 rotate-45" />
                </button>
              </div>
            ))}

            {/* 2. Custom Quick To-Dos */}
            {customTodayTasks.map((task) => (
              <div 
                key={task.id}
                className="flex items-center justify-between p-3 bg-[#FAF9F6]/40 border border-[#1C1C1C] hover:border-[#8B7E74] transition-colors"
              >
                <div className="flex items-center gap-3 flex-1 min-w-0 mr-4">
                  <button 
                    onClick={() => onToggleCustomTask(task.id)}
                    className="flex-shrink-0 text-[#1C1C1C] hover:text-[#8B7E74]"
                  >
                    {task.completed ? (
                      <CheckSquare className="w-5 h-5 text-emerald-700 fill-emerald-50" />
                    ) : (
                      <Square className="w-5 h-5 text-[#8B7E74]/60" />
                    )}
                  </button>
                  <div className="truncate">
                    <span className="inline-block text-[9px] font-mono text-[#8B7E74] bg-[#FAF9F6] border border-dashed border-[#1C1C1C] px-1.5 py-0.2 mr-2">
                      QUICK TO-DO
                    </span>
                    <p className={`inline text-xs md:text-sm font-sans tracking-tight ${task.completed ? 'line-through text-zinc-400 opacity-60' : 'text-[#1C1C1C] font-semibold'}`}>
                      {task.title}
                    </p>
                  </div>
                </div>

                <button 
                  onClick={() => onDeleteCustomTask(task.id)}
                  className="p-1.5 text-zinc-400 hover:text-red-700 hover:bg-red-50 rounded-xs transition-colors"
                  title="태스크 제거"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}

          </div>
        )}

        {/* Form to insert Quick To-Do */}
        <form onSubmit={handleCustomSubmit} className="flex gap-2">
          <input
            type="text"
            value={newCustomTitle}
            onChange={(e) => setNewCustomTitle(e.target.value)}
            className="flex-1 bg-white border border-[#1C1C1C] text-xs px-3 py-2.5 text-[#1C1C1C] focus:outline-none focus:border-[#8B7E74]"
            placeholder="+ 마감 장비 구매, 커피 확보, 모형 수리 등 오늘의 개별 할 일 입력..."
          />
          <button
            type="submit"
            className="bg-[#1C1C1C] hover:bg-[#8B7E74] text-white text-xs font-mono tracking-wider py-2.5 px-4 transition-all duration-200 flex items-center gap-1 flex-shrink-0"
          >
            <Plus className="w-3.5 h-3.5" /> ADD TO-DO
          </button>
        </form>
      </div>

      {/* Famous Architect Quote Display Board (Right column) */}
      <div className="bg-white border-2 border-[#1C1C1C] p-5 md:p-6 flex flex-col justify-between relative overflow-hidden transition-all duration-200 bento-card-active shadow-[2px_2px_0px_0px_#1C1C1C]">
        
        {/* Sketch blueprint border decorations */}
        <div className="absolute top-0 left-0 w-2 h-full bg-[#8B7E74]/20 pointer-events-none"></div>

        <div className="space-y-4">
          <div className="flex justify-between items-center">
            <span className="text-[10px] font-mono tracking-widest text-[#8B7E74] flex items-center gap-1.5 font-bold">
              <Sparkles className="w-3.5 h-3.5 animate-pulse" /> DESIGN PHILOSOPHY
            </span>
            <button 
              onClick={rotateQuote}
              className="p-1 text-[#8B7E74] hover:text-[#1C1C1C] hover:bg-[#FAF9F6] border border-transparent hover:border-[#1C1C1C] transition-all duration-200"
              title="다음 생각"
            >
              <RefreshCw className="w-3 h-3" />
            </button>
          </div>

          <div className="space-y-3 pt-2">
            <blockquote>
              <p className="text-base md:text-lg font-serif italic text-[#1C1C1C] leading-relaxed relative pl-4 border-l-2 border-[#1C1C1C]">
                "{selectedQuote.quote}"
              </p>
              <cite className="block text-right text-xs font-mono text-[#8B7E74] tracking-widest mt-2 font-semibold">
                — {selectedQuote.author}
              </cite>
            </blockquote>
          </div>
        </div>

        <div className="mt-6 border-t border-dashed border-[#1C1C1C]/25 pt-4">
          <h4 className="text-[10px] font-mono text-[#8B7E74] tracking-wider uppercase mb-1 font-bold">STUDIO INSIGHT:</h4>
          <p className="text-xs text-[#524C46] font-sans leading-relaxed">
            {selectedQuote.meaning}
          </p>
        </div>

      </div>
    </div>
  );
}
