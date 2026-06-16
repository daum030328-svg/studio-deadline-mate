import React, { useState, useEffect } from 'react';
import { Shuffle, Info, HelpCircle } from 'lucide-react';

const COMMON_SCALES = [
  { value: 50, label: '1 / 50 (인테리어 디테일)' },
  { value: 100, label: '1 / 100 (소형 주택 설계)' },
  { value: 200, label: '1 / 200 (일반 공공시설)' },
  { value: 300, label: '1 / 300 (중대형 대지 흐름)' },
  { value: 500, label: '1 / 500 (블록/도시 마스터플랜)' },
  { value: 1000, label: '1 / 1000 (광역 분석 다이어그램)' }
];

export default function ScaleCalculator() {
  const [scale, setScale] = useState<number>(200);
  const [direction, setDirection] = useState<'realToModel' | 'modelToReal'>('realToModel');
  
  const [realValue, setRealValue] = useState<string>('15'); // 15 meters
  const [modelValue, setModelValue] = useState<string>('7.5'); // 7.5 centimeters

  // Perform Calculation when inputs change
  useEffect(() => {
    if (direction === 'realToModel') {
      const realNum = parseFloat(realValue);
      if (!isNaN(realNum) && realNum >= 0) {
        // Real meters to Model cm: (Real * 100) / Scale
        const calculated = (realNum * 100) / scale;
        // set model value without triggering infinite loop by relying on direction
        setModelValue(calculated.toFixed(2));
      } else {
        setModelValue('');
      }
    }
  }, [realValue, scale, direction]);

  useEffect(() => {
    if (direction === 'modelToReal') {
      const modelNum = parseFloat(modelValue);
      if (!isNaN(modelNum) && modelNum >= 0) {
        // Model cm to Real meters: (Model * Scale) / 100
        const calculated = (modelNum * scale) / 100;
        setRealValue(calculated.toFixed(2));
      } else {
        setRealValue('');
      }
    }
  }, [modelValue, scale, direction]);

  const handleToggleDirection = () => {
    setDirection(prev => prev === 'realToModel' ? 'modelToReal' : 'realToModel');
  };

  return (
    <div id="architectural-scale-calculator" className="bg-white border-2 border-[#1C1C1C] rounded-none p-5 transition-all duration-200 bento-card-active shadow-[2px_2px_0px_0px_#1C1C1C] h-full flex flex-col justify-between">
      <div>
        <div className="flex justify-between items-center border-b border-[#1C1C1C] pb-3 mb-4">
          <div className="flex items-center gap-2">
            <div className="p-1 px-2 bg-[#1C1C1C] text-white">
              <span className="font-mono text-xs font-bold leading-none">S.C.</span>
            </div>
            <div>
              <h3 className="text-xs font-sans font-bold text-[#1C1C1C]">스튜디오 스케일 도구</h3>
              <p className="text-[9px] text-[#8B7E74] font-mono">DRAFTING SCALE CALCULATOR</p>
            </div>
          </div>
          <button
            onClick={handleToggleDirection}
            className="flex items-center gap-1 px-2 py-1 text-[9px] font-mono text-[#1C1C1C] hover:text-white bg-[#FAF9F6] hover:bg-[#1C1C1C] border border-[#1C1C1C] transition-all font-semibold"
            title="변환 방향 전환"
          >
            <Shuffle className="w-2.5 h-2.5" />
            <span>SWAP</span>
          </button>
        </div>

        <div className="space-y-4 text-xs font-sans">
          {/* Scale Select */}
          <div>
            <label className="block text-[10px] font-mono text-[#1C1C1C] uppercase tracking-wider mb-1.5 font-bold">
              Target Scale (목표 축척)
            </label>
            <select
              value={scale}
              onChange={(e) => setScale(Number(e.target.value))}
              className="w-full bg-[#FAF9F6] border border-[#1C1C1C] text-xs px-3 py-2 text-[#1C1C1C] focus:outline-none focus:border-[#8B7E74] font-mono font-semibold"
            >
              {COMMON_SCALES.map(s => (
                <option key={s.value} value={s.value}>
                  {s.label}
                </option>
              ))}
            </select>
          </div>

          {/* Inputs */}
          <div className="space-y-3.5 pt-1">
            {direction === 'realToModel' ? (
              <>
                {/* Real meters to Model cm */}
                <div>
                  <label className="block text-[10px] font-mono text-[#8B7E74] uppercase tracking-wider mb-1 font-bold">
                    1. 실제 길이 (meters)
                  </label>
                  <div className="flex items-center">
                    <input
                      type="number"
                      step="any"
                      value={realValue}
                      onChange={(e) => {
                        setDirection('realToModel');
                        setRealValue(e.target.value);
                      }}
                      className="flex-1 bg-[#FAF9F6] border border-[#1C1C1C] text-sm px-3 py-2 text-[#1C1C1C] focus:outline-none focus:border-[#8B7E74] font-mono"
                      placeholder="예: 15"
                    />
                    <span className="bg-[#1C1C1C] text-white border border-[#1C1C1C] px-3.5 py-2 text-xs font-mono min-w-[50px] text-center">
                      m
                    </span>
                  </div>
                </div>

                <div className="text-center py-0.5 text-[#1C1C1C] font-mono font-bold leading-none">↓</div>

                <div>
                  <label className="block text-[10px] font-mono text-[#8B7E74] uppercase tracking-wider mb-1 font-bold">
                    2. 환산 모델 길이 (centimeters)
                  </label>
                  <div className="flex items-center">
                    <input
                      type="text"
                      readOnly
                      value={modelValue}
                      className="flex-1 bg-[#FAF9F6] border border-[#1C1C1C] text-sm px-3 py-2 text-[#1C1C1C] font-mono font-bold focus:outline-none"
                      placeholder="환산 결과 출력"
                    />
                    <span className="bg-[#FAF9F6] border-y border-r border-[#1C1C1C] px-3.5 py-2 text-[#1C1C1C] text-xs font-mono min-w-[50px] text-center font-bold">
                      cm
                    </span>
                  </div>
                </div>
              </>
            ) : (
              <>
                {/* Model cm to Real meters */}
                <div>
                  <label className="block text-[10px] font-mono text-[#8B7E74] uppercase tracking-wider mb-1 font-bold">
                    1. 모델 도면상 눈금 (centimeters)
                  </label>
                  <div className="flex items-center">
                    <input
                      type="number"
                      step="any"
                      value={modelValue}
                      onChange={(e) => {
                        setDirection('modelToReal');
                        setModelValue(e.target.value);
                      }}
                      className="flex-1 bg-[#FAF9F6] border border-[#1C1C1C] text-sm px-3 py-2 text-[#1C1C1C] focus:outline-none focus:border-[#8B7E74] font-mono"
                      placeholder="예: 7.5"
                    />
                    <span className="bg-[#1C1C1C] text-white border border-[#1C1C1C] px-3.5 py-2 text-xs font-mono min-w-[50px] text-center">
                      cm
                    </span>
                  </div>
                </div>

                <div className="text-center py-0.5 text-[#1C1C1C] font-mono font-bold leading-none">↓</div>

                <div>
                  <label className="block text-[10px] font-mono text-[#8B7E74] uppercase tracking-wider mb-1 font-bold">
                    2. 실제 대지상 실거리 (meters)
                  </label>
                  <div className="flex items-center">
                    <input
                      type="text"
                      readOnly
                      value={realValue}
                      className="flex-1 bg-[#FAF9F6] border border-[#1C1C1C] text-sm px-3 py-2 text-[#1C1C1C] font-mono font-bold focus:outline-none"
                      placeholder="환산 결과 출력"
                    />
                    <span className="bg-[#FAF9F6] border-y border-r border-[#1C1C1C] px-3.5 py-2 text-[#1C1C1C] text-xs font-mono min-w-[50px] text-center font-bold">
                      m
                    </span>
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Dynamic mm view for extreme precision models (laser cutting wood density checks) */}
      {modelValue && (
        <div className="p-2.5 bg-[#FAF9F6] border border-dashed border-[#1C1C1C] text-[10px] font-mono text-zinc-600 leading-tight mt-4">
          <span className="font-bold text-[#8B7E74]">MATE PRECISION NOTES:</span> 
          <p className="mt-0.5">
            1:{scale} 비율에서 {realValue || '0'}m 는 모형에서 <b>{(parseFloat(modelValue) * 10).toFixed(1)} mm</b> 두께입니다. 레이저 가공 파일 제작에 기입하세요.
          </p>
        </div>
      )}
    </div>
  );
}
