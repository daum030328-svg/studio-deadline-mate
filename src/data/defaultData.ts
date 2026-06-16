import { ProjectPhase, PreSubmissionItem, SavedState } from '../types';

export const DEFAULT_PHASES: ProjectPhase[] = [
  {
    id: 'concept',
    title: '디자인 콘셉트',
    titleEn: 'Concept & Analysis',
    description: '대지 분석, 스페이스 프로그램 수립 및 다이어그램 발전 단계',
    icon: 'MapPin',
    tasks: [
      { id: 'c1', title: '대지 기후/컨텍스트 및 건축 법규 가이드라인 검토', completed: false, isToday: false },
      { id: 'c2', title: '스페이스 프로그램 면적표 작성 및 동선 스터디', completed: false, isToday: false },
      { id: 'c3', title: '매스(Mass) 스터디 및 디자인 다이어그램 구성', completed: false, isToday: false },
      { id: 'c4', title: '사이트 주변 컨텍스트 및 도로망 매핑', completed: false, isToday: false },
      { id: 'c5', title: '프로젝트 에세이 및 대표 타이틀 키워드 선정', completed: false, isToday: false }
    ]
  },
  {
    id: 'plan',
    title: '평면 설계',
    titleEn: 'Floor Plans',
    description: '공간 구획, 가구 배치, 벽체 드로잉 및 도면 스케일 확정 단계',
    icon: 'Grid',
    tasks: [
      { id: 'pl1', title: '실별 치수 및 중심선 구조 그리드 매칭', completed: false, isToday: false },
      { id: 'pl2', title: '벽체 두께 표현 및 단열재/마감 레이어 구분 (해칭)', completed: false, isToday: false },
      { id: 'pl3', title: '문/창문 등 오프닝 규격 수치 및 열림 방향 정리', completed: false, isToday: false },
      { id: 'pl4', title: '스케일감 부여를 위한 동선 가구 및 조경 레이아웃', completed: false, isToday: false },
      { id: 'pl5', title: '도면명, 축척, 방위표(North Arrow) 및 실별 네이밍 정보 기입', completed: false, isToday: false }
    ]
  },
  {
    id: 'section',
    title: '단면 및 입면',
    titleEn: 'Sections & Elevations',
    description: '층고, 구조 결합부, 천장고 및 외부 재료 스펙 결정 단계',
    icon: 'Layers',
    tasks: [
      { id: 's1', title: '기초, 슬래브, 보, 지붕 단면 구조 디테일 검토', completed: false, isToday: false },
      { id: 's2', title: '적절한 층고 설정 및 천장고선 매핑', completed: false, isToday: false },
      { id: 's3', title: '계단 및 코어 단면부 치수/참 마킹 및 안전 핸드레일 표현', completed: false, isToday: false },
      { id: 's4', title: '공간 대비 비율을 표현하는 스케일 피겨(스케일맨) 배치', completed: false, isToday: false },
      { id: 's5', title: '지하 레벨(G.L) 선 표현 및 실외 경사지 단면 매칭', completed: false, isToday: false }
    ]
  },
  {
    id: 'model',
    title: '모형 제작',
    titleEn: 'Physical Model',
    description: '레이저 커팅, 스터디 모형 조립 및 메인 프레젠테이션 모형 마감 단계',
    icon: 'Box',
    tasks: [
      { id: 'm1', title: '대지 등고 및 베이스보드 레이저 커팅용 캐드 도면 변환', completed: false, isToday: false },
      { id: 'm2', title: '스케일에 최적화된 아크릴, 포맥스, 바스우드 재료 선정', completed: false, isToday: false },
      { id: 'm3', title: '벽체/기둥 조립 오차 고려한 틈새 샌딩 스터디', completed: false, isToday: false },
      { id: 'm4', title: '수목, 휴먼 피겨, 주변 동선 텍스처 등 디테일 요소 제작', completed: false, isToday: false },
      { id: 'm5', title: '모형 보존 및 Critic용 베이스보드 아크릴 덮개 제작', completed: false, isToday: false }
    ]
  },
  {
    id: 'panel',
    title: '패널 및 그래픽',
    titleEn: 'Panel & Graphics',
    description: '포토샵 리터칭, 다이어그램 전개 및 포트폴리오 스타일 배치 단계',
    icon: 'LayoutGrid',
    tasks: [
      { id: 'p1', title: '출력 시 판독하기 좋은 패널 캔버스 그리드 구성 (3단/4단 등)', completed: false, isToday: false },
      { id: 'p2', title: '메인 투시도/조감도 렌더링 리터칭 및 일조 표현', completed: false, isToday: false },
      { id: 'p3', title: '기능별 조닝 다이어그램 고대비 컬러 매칭', completed: false, isToday: false },
      { id: 'p4', title: '글자 크기가 먼 거리에서도 읽히는 텍스트 위계 설정', completed: false, isToday: false },
      { id: 'p5', title: '도판 이미지 해상도(300DPI 이상) 재인쇄용 점검', completed: false, isToday: false }
    ]
  },
  {
    id: 'presentation',
    title: '발표 및 프레젠테이션',
    titleEn: 'Jury Presentation',
    description: '심사 시나리오 구성, 슬라이드 덱 조율 및 발표 현장 연출 단계',
    icon: 'Presentation',
    tasks: [
      { id: 'pr1', title: '핵심 아이디어를 요약한 5~10분 크리틱용 시나리오 스크립트 작성', completed: false, isToday: false },
      { id: 'pr2', title: '프로젝트 흐름과 일치하는 미니멀리스트 슬라이드 덱 정리', completed: false, isToday: false },
      { id: 'pr3', title: '질의응답(Q&A) 예상 질문 리스트 작성 및 기술 답변 준비', completed: false, isToday: false },
      { id: 'pr4', title: '발표 도중 사용될 매스 모형 분해/결합 시뮬레이션', completed: false, isToday: false },
      { id: 'pr5', title: '핵심 렌더링 및 모서리 디테일 클로즈업 사진 패널 연동', completed: false, isToday: false }
    ]
  }
];

export const DEFAULT_PRE_SUBMISSION: PreSubmissionItem[] = [
  // Printing (출력 관리)
  {
    id: 'pre-pr1',
    category: 'printing',
    title: '플로터 전용 드라이버 설치',
    description: '출력소의 플로터 드라이버(HP, Epson 등)를 미리 설치하여 인쇄 오류와 속도 저하를 방지합니다.',
    completed: false
  },
  {
    id: 'pre-pr2',
    category: 'printing',
    title: 'A0/A1 롤 용지 여백 가이드라인 준수',
    description: '인쇄 시 가장자리가 잘리지 않도록 3~5mm 정도의 안전 여백을 캐드 또는 포토샵 레이아웃에서 구성합니다.',
    completed: false
  },
  {
    id: 'pre-pr3',
    category: 'printing',
    title: 'CMYK 변환 및 투명 레이어 병합',
    description: '모니터(RGB)와 인쇄물(CMYK)의 색조 차이를 예방하고, 실가닥 렌더링 겹침 오류를 잡기 위해 레이어를 완전 병합합거나 PDF/X 포맷으로 내보냅니다.',
    completed: false
  },
  {
    id: 'pre-pr4',
    category: 'printing',
    title: '파일 폰트 아웃라인 처리(곡선화)',
    description: '일러스트레이터나 인디자인 파일 인쇄 시 폰트 깨짐 방지를 위해 모든 텍스트를 곡선화(Create Outlines) 처리합니다.',
    completed: false
  },
  {
    id: 'pre-pr5',
    category: 'printing',
    title: '대형 출력소 피크 시각 예약 및 사본 저장',
    description: '마감 직전 출력소는 엄청나게 붐빕니다. 전날 오전 등에 선제적으로 인쇄 일정을 확인하여 예비 전송을 마칩니다.',
    completed: false
  },

  // Model (모형 수송 및 제작)
  {
    id: 'pre-m1',
    category: 'model',
    title: '등고 베이스 플레이트 및 타이틀 부착',
    description: '모형 하단 보드가 마감의 신뢰성을 보여줍니다. 폼보드나 아크릴 측면을 블랙 마스킹테이프나 바스우드로 단정하게 덧대어 정리합니다.',
    completed: false
  },
  {
    id: 'pre-m2',
    category: 'model',
    title: '스프레이 본드 및 가접합부 자국 정리',
    description: '77 스프레이 본드 도포 후 나타난 하얀 백화 얼룩을 투명 미네랄 스프레이나 칼날 끝으로 조심히 긁어내 청소해 줍니다.',
    completed: false
  },
  {
    id: 'pre-m3',
    category: 'model',
    title: ' transport 안전 박스 및 완충재 구비',
    description: '모형 반입 중 계단이나 대중교통 탑승 시 바람과 조각 이탈에 대비하여 상부 덮개가 있는 박스 및 신문지 보강을 완료합니다.',
    completed: false
  },
  {
    id: 'pre-m4',
    category: 'model',
    title: '모형 현장 응급 보수 키트(Fix-it Kit)',
    description: '심사장 이동 도중 작은 창문 프레임이나 가구 수목이 이탈할 수 있으므로 록타이트 순순접착제, 목공풀, 핀셋, 여분의 칼날을 파우치에 챙깁니다.',
    completed: false
  },
  {
    id: 'pre-m5',
    category: 'model',
    title: '정전기 먼지 제거용 브러시 및 먼지 청소',
    description: '아크릴 및 투명 모형 부품에 눌어붙은 먼지는 미니 메이크업 브러시나 에어 스프레이를 사용해 한 번 통풍해 줍니다.',
    completed: false
  },

  // Presentation (발표 최종 점검)
  {
    id: 'pre-p1',
    category: 'presentation',
    title: '클라우드 실시간 백업 및 USB 이중화',
    description: '발표용 PDF 파일은 구글 드라이브와 USB 2군데에 저장하고, 폰트 에러 방지를 위해 원본 PPTX 외에 호환 PDF 버전을 무조건 병행합니다.',
    completed: false
  },
  {
    id: 'pre-p2',
    category: 'presentation',
    title: '프레젠터/포인터 연결 젠더 준비',
    description: 'USB-C 타입 젠더, HDMI 젠더를 전용 가방에 넣어 지참하고, 무선 프리젠터의 AAA 무선 배터리가 완충되어 있는지 조사합니다.',
    completed: false
  },
  {
    id: 'pre-p3',
    category: 'presentation',
    title: '모형 조립용 메커니즘 리허설',
    description: '크리틱 도중 한 손으로 매스나 뚜껑을 들어 올리며 단면 내부를 보여줘야 할 동선이 있다면 뻑뻑하지 않게 가조립 유격을 한 번 마찰해 봅니다.',
    completed: false
  },
  {
    id: 'pre-p4',
    category: 'presentation',
    title: '크리틱 스톱워치 타임 연출 마킹',
    description: '설계 발표 제한시간(예: 7분) 중 3분 도면 설명, 3분 모형 및 렌더링, 1분 요약 등 스크립트 도장 시간을 배분하여 초과 탈락을 방지합니다.',
    completed: false
  }
];

export const getInitialSavedState = (): SavedState => {
  // Try to load from localStorage first
  try {
    const saved = localStorage.getItem('studio_deadline_mate_state');
    if (saved) {
      const parsed = JSON.parse(saved);
      // Ensure all fields are present
      if (parsed.projectName && parsed.deadlineDate && parsed.phases && parsed.preSubmission) {
        return parsed;
      }
    }
  } catch (e) {
    console.error('Failed to parse saved state from localStorage:', e);
  }

  // Fallback default state
  const defaultDeadline = new Date();
  defaultDeadline.setDate(defaultDeadline.getDate() + 14); // default 2 weeks away
  defaultDeadline.setHours(14, 0, 0, 0); // At 2:00 PM

  return {
    projectName: '2026 1학기 설계 스튜디오 마감',
    deadlineDate: defaultDeadline.toISOString().slice(0, 16), // YYYY-MM-DDTHH:mm
    phases: DEFAULT_PHASES,
    preSubmission: DEFAULT_PRE_SUBMISSION,
    customTodayTasks: []
  };
};

export const saveStateToLocalStorage = (state: SavedState) => {
  try {
    localStorage.setItem('studio_deadline_mate_state', JSON.stringify(state));
  } catch (e) {
    console.error('Failed to save state to localStorage:', e);
  }
};
