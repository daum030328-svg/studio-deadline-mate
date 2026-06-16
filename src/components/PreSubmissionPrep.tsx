import React, { useState } from 'react';
import { PreSubmissionItem } from '../types';
import { 
  Printer, Box, Presentation, CheckSquare, Square, 
  Plus, Trash2, HelpCircle, AlertCircle, Sparkles 
} from 'lucide-react';

interface PreSubmissionPrepProps {
  items: PreSubmissionItem[];
  onToggleItem: (id: string) => void;
  onAddItem: (category: 'printing' | 'model' | 'presentation', title: string, description: string) => void;
  onDeleteItem: (id: string) => void;
}

export default function PreSubmissionPrep({
  items,
  onToggleItem,
  onAddItem,
  onDeleteItem
}: PreSubmissionPrepProps) {
  const [activeCategory, setActiveCategory] = useState<'printing' | 'model' | 'presentation'>('printing');
  const [newTitle, setNewTitle] = useState('');
  const [newDesc, setNewDesc] = useState('');
  const [showTip, setShowTip] = useState(true);

  const filteredItems = items.filter(item => item.category === activeCategory);

  const handleAddSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (newTitle.trim() === '') return;
    onAddItem(activeCategory, newTitle.trim(), newDesc.trim() || '추가된 맞춤 마감 체크 규정입니다.');
    setNewTitle('');
    setNewDesc('');
  };

  // Specific Tips based on categories
  const getCategoryTip = () => {
    switch (activeCategory) {
      case 'printing':
        return {
          title: "PLOTTER SUBMISSION TIP",
          text: "평면/입면에 투명 오버레이나 그라디언트 효과를 넣었을 때 일반 복사 집 플로터에서는 병합 에러로 검게 인쇄되거나 흐르게 인쇄될 수 있어 위험합니다. 최종 PDF를 'Acrobat Standard (PDF/X-1a)' 형식으로 저장해 호환성을 확보하세요. 특히 마감 당일 새벽 3시는 대기 줄이 수십 명씩 발생하므로 가출력(덤프)을 전날 주간에 마치는 것이 불변의 생존수칙입니다.",
          color: "text-amber-800 bg-amber-50/70 border-amber-100"
        };
      case 'model':
        return {
          title: "PHYSICAL MODEL HANDLING TIP",
          text: "스터디 모형에서 크리틱용 모형으로 이동할 때 가장 흔히 떼어지는 것은 '수목 모형, 휴먼 피겨, 창문 프레임'입니다. 목공풀보다 강하고 아크릴을 백화시키지 않는 친환경 순간접착제(아크릴용 정밀 접착제)와 핀셋을 무조건 가방에 챙겨 심사장에 들어가시기 바랍니다. 모형 베이스보드의 모서리를 검정 테이프로 마스킹해두면 모형 자체가 3배 더 조밀하고 완성도 있어 보이는 효과를 줍니다.",
          color: "text-[#5A4E42] bg-[#FAF8F3] border-[#E5E2D9]"
        };
      case 'presentation':
        return {
          title: "JURY RUNTIMES & DECK TIP",
          text: "대부분의 한학기 설계 과제 심사는 인당 발표 5~7분, 질의응답 10분 내외로 기계적으로 제한됩니다. 심사위원(Tutor)들은 슬라이드 본문의 과다한 텍스트를 읽을 시간이 없습니다. '메인 콘셉트 이미지 3개'와 '1:100 평면 다이어그램'이 첫 3분에 각인되게 스피치 동선을 조율하고, PPT 빔프로젝터가 HDMI 포트인지 C-Type 단자인지 미리 시연해보아야 소중한 발표 시간을 온전히 확보합니다.",
          color: "text-zinc-800 bg-neutral-50 border-neutral-200"
        };
    }
  };

  const activeTip = getCategoryTip();

  return (
    <div id="pre-submission-block" className="space-y-5">
      
      {/* Block Header */}
      <div className="flex justify-between items-end">
        <h2 className="text-xs font-mono uppercase tracking-widest text-[#8B7E74] flex items-center gap-2 font-bold">
          <span>02 . PRE-SUBMISSION VERIFIER</span>
          <span className="text-[9px] text-[#8B7E74]/60 font-semibold">| 인쇄, 모형, 크리틱 준비</span>
        </h2>
        
        <span className="text-[10px] text-[#1C1C1C] font-mono font-bold">CRUCIAL AUDITS</span>
      </div>

      {/* Category Tab Selector */}
      <div className="flex flex-col sm:flex-row border-2 border-[#1C1C1C] overflow-hidden bg-white shadow-[2px_2px_0px_0px_#1C1C1C]">
        <button
          onClick={() => { setActiveCategory('printing'); setShowTip(true); }}
          className={`flex-1 py-3.5 text-xs font-mono tracking-wider transition-all flex items-center justify-center gap-2 rounded-none border-b sm:border-b-0 sm:border-r border-[#1C1C1C] ${
            activeCategory === 'printing'
              ? 'bg-[#1C1C1C] text-white font-bold'
              : 'bg-white text-[#1C1C1C] hover:bg-[#FAF9F6]'
          }`}
        >
          <Printer className="w-4 h-4" />
          <span>OUTPUT & PLOTTING</span>
          <span className="text-[9px] font-bold hidden sm:inline">(출력 및 인쇄)</span>
        </button>

        <button
          onClick={() => { setActiveCategory('model'); setShowTip(true); }}
          className={`flex-1 py-3.5 text-xs font-mono tracking-wider transition-all flex items-center justify-center gap-2 rounded-none border-b sm:border-b-0 sm:border-r border-[#1C1C1C] ${
            activeCategory === 'model'
              ? 'bg-[#1C1C1C] text-white font-bold'
              : 'bg-white text-[#1C1C1C] hover:bg-[#FAF9F6]'
          }`}
        >
          <Box className="w-4 h-4" />
          <span>PHYSICAL MODEL</span>
          <span className="text-[9px] font-bold hidden sm:inline">(피지컬 모형)</span>
        </button>

        <button
          onClick={() => { setActiveCategory('presentation'); setShowTip(true); }}
          className={`flex-1 py-3.5 text-xs font-mono tracking-wider transition-all flex items-center justify-center gap-2 rounded-none ${
            activeCategory === 'presentation'
              ? 'bg-[#1C1C1C] text-white font-bold'
              : 'bg-white text-[#1C1C1C] hover:bg-[#FAF9F6]'
          }`}
        >
          <Presentation className="w-4 h-4" />
          <span>JURY CRITIC PREP</span>
          <span className="text-[9px] font-bold hidden sm:inline">(발표 & 질의응답)</span>
        </button>
      </div>

      {/* Architectural Guidance Box (Dismissible) */}
      {showTip && (
        <div className={`p-4 border-2 border-[#1C1C1C] text-xs leading-relaxed font-sans ${activeTip.color} transition-all duration-300 flex items-start gap-4 relative shadow-[1px_1px_0px_0px_#1C1C1C]`}>
          <AlertCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />
          <div className="space-y-1">
            <span className="font-mono font-black tracking-widest text-[9.5px] block">{activeTip.title}</span>
            <p className="text-[#1C1C1C] font-medium">{activeTip.text}</p>
          </div>
          <button 
            onClick={() => setShowTip(false)}
            className="absolute top-2 right-2 text-[#1C1C1C] hover:text-[#8B7E74] text-sm font-bold font-mono"
            title="길라잡이 닫기"
          >
            ×
          </button>
        </div>
      )}

      {/* Main Checklist Card List */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {filteredItems.map(item => (
          <div 
            key={item.id}
            className={`p-4 border-2 transition-all duration-200 flex items-start gap-3 justify-between bento-card-active shadow-[2px_2px_0px_0px_#1C1C1C] ${
              item.completed
                ? 'bg-[#FAF9F6]/40 border-[#1C1C1C]/25 text-zinc-400'
                : 'bg-white border-[#1C1C1C] hover:border-[#8B7E74]'
            }`}
          >
            <div className="flex items-start gap-2.5 flex-1 min-w-0">
              <button
                onClick={() => onToggleItem(item.id)}
                className="mt-0.5 flex-shrink-0 text-[#1C1C1C] hover:text-[#8B7E74] transition-colors"
              >
                {item.completed ? (
                  <CheckSquare className="w-5 h-5 text-emerald-700 fill-emerald-50" />
                ) : (
                  <Square className="w-5 h-5 text-[#8B7E74]/60" />
                )}
              </button>
              <div className="space-y-1">
                <span className={`text-[13px] font-sans font-bold tracking-tight block ${item.completed ? 'line-through text-zinc-400 opacity-65' : 'text-[#1C1C1C]'}`}>
                  {item.title}
                </span>
                <p className="text-[11px] text-[#524C46] font-sans leading-relaxed font-semibold">
                  {item.description}
                </p>
              </div>
            </div>

            <button
              onClick={() => onDeleteItem(item.id)}
              className="p-1 text-[#1C1C1C] hover:text-red-700 hover:bg-red-50 rounded-xs transition-all duration-150 flex-shrink-0 self-start"
              title="항목 삭제"
            >
              <Trash2 className="w-3.5 h-3.5" />
            </button>
          </div>
        ))}
      </div>

      {/* Adding custom audit items */}
      <div className="bg-[#FAF9F6] border-2 border-[#1C1C1C] p-4 shadow-[2px_2px_0px_0px_#1C1C1C]">
        <form onSubmit={handleAddSubmit} className="space-y-3">
          <span className="text-[10px] font-mono tracking-widest text-[#1C1C1C] block uppercase font-bold">
            + CUSTOM PRE-SUBMISSION RULE (기억해야 할 나만의 경고나 준비물 등록)
          </span>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <input
              type="text"
              value={newTitle}
              onChange={(e) => setNewTitle(e.target.value)}
              className="bg-white border border-[#1C1C1C] text-xs px-3 py-2.5 text-[#1C1C1C] focus:outline-none focus:border-[#8B7E74]"
              placeholder="예: 2안용 대안 모형 전면부 아크릴 추가 구매"
              required
            />
            <div className="flex gap-2">
              <input
                type="text"
                value={newDesc}
                onChange={(e) => setNewDesc(e.target.value)}
                className="flex-1 bg-white border border-[#1C1C1C] text-xs px-3 py-2.5 text-[#1C1C1C] focus:outline-none focus:border-[#8B7E74]"
                placeholder="간략한 이유나 대처법 기입 (예: 전날 저녁 6시까지 드림디포 재고 확인)"
              />
              <button
                type="submit"
                className="bg-[#1C1C1C] hover:bg-[#8B7E74] text-white text-xs font-mono tracking-wider py-2.5 px-4 transition-all duration-200 flex-shrink-0 uppercase font-bold"
              >
                ADD AUDIT
              </button>
            </div>
          </div>
        </form>
      </div>

    </div>
  );
}
