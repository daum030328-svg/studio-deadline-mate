import React, { useState } from 'react';
import { PenSquare, Trash2, CheckCircle2, MessageSquare, Plus, AlertCircle } from 'lucide-react';

export interface CritiqueNote {
  id: string;
  tutorName: string;
  date: string;
  content: string;
  isAddressed: boolean;
  priority: 'high' | 'normal';
}

interface TutorFeedbackProps {
  notes: CritiqueNote[];
  onAddNote: (note: Omit<CritiqueNote, 'id' | 'date'>) => void;
  onToggleNoteAddressed: (id: string) => void;
  onDeleteNote: (id: string) => void;
}

export default function TutorFeedback({
  notes,
  onAddNote,
  onToggleNoteAddressed,
  onDeleteNote
}: TutorFeedbackProps) {
  const [tutorName, setTutorName] = useState('');
  const [content, setContent] = useState('');
  const [priority, setPriority] = useState<'high' | 'normal'>('normal');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (content.trim() === '') return;
    onAddNote({
      tutorName: tutorName.trim() || '담당 교수/튜터',
      content: content.trim(),
      priority,
      isAddressed: false
    });
    setContent('');
    setTutorName('');
    setPriority('normal');
  };

  return (
    <div id="tutor-critic-section" className="bg-white border-2 border-[#1C1C1C] rounded-none p-5 relative bento-card-active shadow-[2px_2px_0px_0px_#1C1C1C]">
      <div className="flex justify-between items-center border-b border-[#1C1C1C] pb-3 mb-4">
        <div className="flex items-center gap-2">
          <div className="p-1.5 bg-[#1C1C1C] text-white">
            <PenSquare className="w-4 h-4" />
          </div>
          <div>
            <h3 className="text-xs font-sans font-bold text-[#1C1C1C]">크리틱 피드백 아카이브</h3>
            <p className="text-[9px] text-[#8B7E74] font-mono">DESK CRITIC & TUTOR FEEDBACK LOG</p>
          </div>
        </div>
        <span className="text-[10px] font-mono text-white bg-[#1C1C1C] px-2 py-0.5 border border-[#1C1C1C] font-semibold">
          {notes.filter(n => n.isAddressed).length} / {notes.length} RESOLVED
        </span>
      </div>

      {/* Grid container */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        
        {/* Log input form (1 col) */}
        <div className="bg-[#FAF9F6] p-4 border border-[#1C1C1C] h-fit">
          <form onSubmit={handleSubmit} className="space-y-3 font-sans text-xs">
            <span className="text-[10px] font-mono tracking-widest text-[#1C1C1C] block uppercase font-bold">
              + NEW CRITIC MEMO (피드백 추가)
            </span>
            
            <div>
              <label className="block text-[10px] font-mono text-[#8B7E74] mb-1 font-bold">Tutor or Critic Name (교수/크리틱 명)</label>
              <input
                type="text"
                value={tutorName}
                onChange={(e) => setTutorName(e.target.value)}
                className="w-full bg-white border border-[#1C1C1C] text-xs px-3 py-2 text-[#1C1C1C] focus:outline-none focus:border-[#8B7E74]"
                placeholder="예: 김건축 교수님"
              />
            </div>

            <div>
              <label className="block text-[10px] font-mono text-[#8B7E74] mb-1 font-bold">Feedback Content (지적 및 개선 권장 사항)</label>
              <textarea
                value={content}
                onChange={(e) => setContent(e.target.value)}
                rows={3}
                className="w-full bg-white border border-[#1C1C1C] text-xs p-3 text-[#1C1C1C] focus:outline-none focus:border-[#8B7E74] resize-none"
                placeholder="예: '주출입구 동선이 차도와 가까워 위험하니 선큰 가든을 만들어 레벨차를 두거나 후면으로 동선을 우회해 볼 것.'"
                required
              />
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
              <div className="flex items-center gap-1.5 flex-wrap">
                <span className="text-[10px] font-mono text-[#1C1C1C] font-bold">수정:</span>
                <button
                  type="button"
                  onClick={() => setPriority('normal')}
                  className={`px-2 py-0.5 text-[9px] font-mono border transition-all font-bold ${
                    priority === 'normal' 
                      ? 'bg-[#1C1C1C] text-white border-[#1C1C1C]' 
                      : 'bg-white text-zinc-400 border-[#1C1C1C]'
                  }`}
                >
                  보통
                </button>
                <button
                  type="button"
                  onClick={() => setPriority('high')}
                  className={`px-2 py-0.5 text-[9px] font-mono border transition-all font-bold ${
                    priority === 'high' 
                      ? 'bg-red-800 border-red-800 text-white' 
                      : 'bg-white text-zinc-400 border-[#1C1C1C]'
                  }`}
                >
                  긴급
                </button>
              </div>

              <button
                type="submit"
                className="bg-[#1C1C1C] hover:bg-[#8B7E74] text-white text-[10px] font-mono tracking-wider py-2 px-3.5 transition-all duration-200 flex items-center gap-1 uppercase font-bold justify-center"
              >
                <Plus className="w-3 h-3" /> LOG 피드백
              </button>
            </div>
          </form>
        </div>

        {/* Notes display board (2 cols) */}
        <div className="lg:col-span-2 space-y-2.5 max-h-[295px] overflow-y-auto pr-1">
          {notes.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center py-12 border-2 border-dashed border-[#1C1C1C]/15 text-xs text-[#8B7E74] text-center bg-[#FAF9F6]/40">
              <MessageSquare className="w-7 h-7 text-[#8B7E74]/45 mb-2" />
              <p className="font-semibold font-sans text-[#1C1C1C]">등록된 크리틱 피드백이 없습니다.</p>
              <p className="text-[10px] font-mono mt-0.5 text-[#8B7E74]/80 max-w-sm">
                중간고사/기말고사 튜터 피드백이나 합평 지적사항을 박스에 적어두면 설계 수정 체크가 훨씬 확실해집니다.
              </p>
            </div>
          ) : (
            notes.map((note) => (
              <div 
                key={note.id}
                className={`p-3.5 border transition-all duration-200 relative ${
                  note.isAddressed
                    ? 'bg-[#FAF9F6]/40 border-[#1C1C1C]/15 text-zinc-400'
                    : 'bg-white border-[#1C1C1C] hover:border-[#8B7E74] shadow-[1px_1px_0px_0px_#1C1C1C]'
                }`}
              >
                {/* Side highlight line based on urgency */}
                {!note.isAddressed && (
                  <div className={`absolute top-0 left-0 w-1.5 h-full ${note.priority === 'high' ? 'bg-red-850' : 'bg-[#1C1C1C]'}`} />
                )}

                <div className="flex items-start justify-between gap-4 pl-1.5">
                  <div className="space-y-1.5 flex-1 select-none">
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                      <span className={`text-[10.5px] font-sans font-bold ${note.isAddressed ? 'text-zinc-400' : 'text-[#1C1C1C]'}`}>
                        {note.tutorName}
                      </span>
                      <span className="text-[9.5px] font-mono text-zinc-400 font-semibold">
                        {note.date}
                      </span>
                      {note.priority === 'high' && !note.isAddressed && (
                        <span className="px-1.5 py-0.2 bg-red-50 text-red-800 border border-red-100 text-[8.5px] font-mono font-bold">
                          RE-DESIGN REQUIRED
                        </span>
                      )}
                    </div>
                    
                    <p className={`text-xs font-sans leading-relaxed ${note.isAddressed ? 'line-through opacity-50' : 'text-[#33312E] font-medium'}`}>
                      {note.content}
                    </p>
                  </div>

                  {/* Actions */}
                  <div className="flex items-center gap-1 flex-shrink-0">
                    <button
                      onClick={() => onToggleNoteAddressed(note.id)}
                      className={`p-1.5 rounded-none border text-[10px] font-mono font-bold transition-all ${
                        note.isAddressed
                          ? 'bg-[#FAF9F6] text-[#8B7E74] border-[#1C1C1C]'
                          : 'bg-white text-[#1C1C1C] border-[#1C1C1C] hover:bg-[#1C1C1C] hover:text-white'
                      }`}
                      title={note.isAddressed ? "미해결로 원복" : "동선/평면 반영 완료 처리"}
                    >
                      {note.isAddressed ? 'RESOLVED' : 'RESOLVE'}
                    </button>
                    
                    <button
                      onClick={() => onDeleteNote(note.id)}
                      className="p-1.5 text-zinc-400 hover:text-red-700 hover:bg-red-50 rounded-xs transition-colors"
                      title="크리틱 메모 삭제"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

      </div>
    </div>
  );
}
