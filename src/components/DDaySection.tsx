import React, { useState, useEffect } from 'react';
import { Calendar, Clock, Edit2, Check, AlertCircle } from 'lucide-react';

interface DDaySectionProps {
  projectName: string;
  deadlineDate: string;
  onUpdate: (projectName: string, deadlineDate: string) => void;
  totalProgress: number;
}

export default function DDaySection({
  projectName,
  deadlineDate,
  onUpdate,
  totalProgress
}: DDaySectionProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [editedName, setEditedName] = useState(projectName);
  const [editedDate, setEditedDate] = useState(deadlineDate);

  // Countdown timer state
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
    isOver: false
  });

  useEffect(() => {
    setEditedName(projectName);
  }, [projectName]);

  useEffect(() => {
    setEditedDate(deadlineDate);
  }, [deadlineDate]);

  useEffect(() => {
    const calculateTimeLeft = () => {
      const difference = +new Date(deadlineDate) - +new Date();
      if (difference <= 0) {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0, isOver: true });
        return;
      }

      setTimeLeft({
        days: Math.floor(difference / (1000 * 60 * 60 * 24)),
        hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((difference / 1000 / 60) % 60),
        seconds: Math.floor((difference / 1000) % 60),
        isOver: false
      });
    };

    calculateTimeLeft();
    const timer = setInterval(calculateTimeLeft, 1000);

    return () => clearInterval(timer);
  }, [deadlineDate]);

  const handleSave = () => {
    if (editedName.trim() === '') return;
    onUpdate(editedName, editedDate);
    setIsEditing(false);
  };

  // Convert Date string to localized handsome format
  const getFormattedDeadline = () => {
    try {
      const dateObj = new Date(deadlineDate);
      return dateObj.toLocaleDateString('ko-KR', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        weekday: 'short',
        hour: '2-digit',
        minute: '2-digit'
      });
    } catch (e) {
      return deadlineDate;
    }
  };

  return (
    <div id="dday-control-block" className="bg-white border-2 border-[#1C1C1C] rounded-none p-5 md:p-6 lg:p-8 transition-all relative overflow-hidden bento-card-active shadow-[2px_2px_0px_0px_#1C1C1C]">
      {/* Accent corner visual to feel like dynamic drafting sheets */}
      <div className="absolute top-0 right-0 w-12 h-12 border-t-2 border-r-2 border-[#1C1C1C]/20 pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-12 h-12 border-b-2 border-l-2 border-[#1C1C1C]/20 pointer-events-none"></div>

      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
        
        {/* Left Hand: Project Info / Edit Area */}
        <div className="space-y-3 flex-1">
          <div className="flex items-center gap-2 text-xs font-mono tracking-widest text-[#8B7E74]">
            <span className="px-2 py-0.5 bg-[#FAF9F6] border border-[#1C1C1C] text-[#1C1C1C] font-semibold">PROJECT SHEET</span>
            <span>SCALE: 1 / 1 REAL-TIME</span>
          </div>

          {isEditing ? (
            <div className="space-y-3 pt-1">
              <div>
                <label className="block text-[10px] font-mono uppercase tracking-wider text-[#1C1C1C] mb-1">Project Name (설계 주제)</label>
                <input
                  type="text"
                  value={editedName}
                  onChange={(e) => setEditedName(e.target.value)}
                  className="w-full bg-[#FAF9F6] border border-[#1C1C1C] px-3 py-2 text-sm text-[#1C1C1C] focus:outline-none focus:ring-1 focus:ring-[#1C1C1C] font-sans"
                  placeholder="예: 서울 문화 복합 미디어센터 설계"
                />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[10px] font-mono uppercase tracking-wider text-[#1C1C1C] mb-1">Jury Deadline (심사 마감 일시)</label>
                  <input
                    type="datetime-local"
                    value={editedDate}
                    onChange={(e) => setEditedDate(e.target.value)}
                    className="w-full bg-[#FAF9F6] border border-[#1C1C1C] px-3 py-2 text-sm text-[#1C1C1C] focus:outline-none font-mono"
                  />
                </div>
                <div className="flex items-end">
                  <button
                    onClick={handleSave}
                    className="w-full bg-[#1C1C1C] hover:bg-[#8B7E74] text-white text-xs font-mono tracking-wider py-2.5 px-4 transition-all duration-200 flex items-center justify-center gap-2 uppercase"
                  >
                    <Check className="w-3.5 h-3.5" /> Save Changes
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <div className="group">
              <div className="flex items-center gap-3">
                <h1 className="text-xl md:text-2xl font-display font-medium text-[#1C1C1C] tracking-tight">
                  {projectName}
                </h1>
                <button
                  onClick={() => setIsEditing(true)}
                  className="p-1 text-[#8B7E74] hover:text-[#1C1C1C] hover:bg-[#FAF9F6] border border-transparent hover:border-[#1C1C1C] rounded-none transition-colors duration-200"
                  title="프로젝트 정보 변경"
                >
                  <Edit2 className="w-3.5 h-3.5" />
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-[#78716C] mt-2 font-mono">
                <span className="flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5" /> {getFormattedDeadline()}
                </span>
                <span className="w-1 h-1 rounded-full bg-[#D6D3D1]"></span>
                <span className="flex items-center gap-1 text-[#1C1C1C] font-semibold">
                  <Clock className="w-3.5 h-3.5" /> {timeLeft.isOver ? '마감 종료' : '마감 전 전력 질주 기간'}
                </span>
              </div>
            </div>
          )}

          {/* Progress Bar styled as Technical Scale Rule */}
          <div className="pt-2">
            <div className="flex justify-between items-center text-[10px] font-mono text-[#78716C] mb-1">
              <span>OVERALL PROJECT MILESTONES (진척도)</span>
              <span className="text-[#1C1C1C] font-bold">{Math.round(totalProgress)}% SECURED</span>
            </div>
            <div className="h-3 bg-[#FAF9F6] border border-[#1C1C1C] rounded-none overflow-hidden relative">
              {/* Drafting marks inside progress bar to give that Blueprint blueprint sheet look */}
              <div className="absolute inset-x-0 top-0 h-full flex justify-between px-4 opacity-30 pointer-events-none text-[6px] font-mono text-[#1C1C1C]">
                <span>I</span><span>I</span><span>I</span><span>I</span><span>I</span>
              </div>
              <div 
                className="h-full bg-linear-to-r from-[#8B7E74] to-[#1C1C1C] transition-all duration-500 ease-out relative"
                style={{ width: `${totalProgress}%` }}
              >
                <div className="absolute right-0 top-0 h-full w-1 bg-[#1C1C1C] animate-pulse"></div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Hand: Aesthetic Architectural D-Day Countdown Clock */}
        <div className="flex flex-col items-center justify-center border-t lg:border-t-0 lg:border-l border-[#1C1C1C]/15 pt-5 lg:pt-0 lg:pl-8 min-w-[260px]">
          <span className="text-[10px] font-mono uppercase tracking-widest text-[#78716C] mb-2 font-semibold">TIME REMAINING TO CRITIC</span>
          
          {timeLeft.isOver ? (
            <div className="flex flex-col items-center justify-center py-2 px-3 text-red-600 bg-red-50 border border-red-500 rounded-none w-full text-center">
              <AlertCircle className="w-5 h-5 mb-1 text-red-500" />
              <span className="text-xs font-mono font-bold">SUBMISSION TIME OVER</span>
              <span className="text-[10px] mt-0.5">수고하셨습니다! 다음 크리틱을 준비하세요.</span>
            </div>
          ) : (
            <div className="flex items-center gap-1.5 md:gap-2.5">
              <div className="text-center">
                <div className="bg-[#FAF9F6] border border-[#1C1C1C] px-2 md:px-3 py-2 text-[#1C1C1C] font-mono text-lg md:text-xl lg:text-2xl font-bold min-w-[48px] shadow-[1px_1px_0px_0px_#1C1C1C]">
                  {String(timeLeft.days).padStart(2, '0')}
                </div>
                <span className="text-[9px] font-mono text-[#78716C] mt-1 block tracking-wider font-semibold">DAYS</span>
              </div>
              <span className="text-lg font-bold text-[#1C1C1C] translate-y-[-8px]">:</span>
              <div className="text-center">
                <div className="bg-[#FAF9F6] border border-[#1C1C1C] px-2 md:px-3 py-2 text-[#1C1C1C] font-mono text-lg md:text-xl lg:text-2xl font-bold min-w-[48px] shadow-[1px_1px_0px_0px_#1C1C1C]">
                  {String(timeLeft.hours).padStart(2, '0')}
                </div>
                <span className="text-[9px] font-mono text-[#78716C] mt-1 block tracking-wider font-semibold">HRS</span>
              </div>
              <span className="text-lg font-bold text-[#1C1C1C] translate-y-[-8px]">:</span>
              <div className="text-center">
                <div className="bg-[#FAF9F6] border border-[#1C1C1C] px-2 md:px-3 py-2 text-[#1C1C1C] font-mono text-lg md:text-xl lg:text-2xl font-bold min-w-[48px] shadow-[1px_1px_0px_0px_#1C1C1C]">
                  {String(timeLeft.minutes).padStart(2, '0')}
                </div>
                <span className="text-[9px] font-mono text-[#78716C] mt-1 block tracking-wider font-semibold">MIN</span>
              </div>
              <span className="text-lg font-bold text-[#1C1C1C] translate-y-[-8px]">:</span>
              <div className="text-center">
                <div className="bg-[#1C1C1C] border border-[#1C1C1C] px-2 md:px-3 py-2 text-white font-mono text-lg md:text-xl lg:text-2xl font-bold min-w-[48px] shadow-[1px_1px_0px_0px_#1C1C1C]">
                  {String(timeLeft.seconds).padStart(2, '0')}
                </div>
                <span className="text-[9px] font-mono text-[#78716C] mt-1 block tracking-wider font-semibold">SEC</span>
              </div>
            </div>
          )}
        </div>

      </div>
    </div>
  );
}
