import avatar from '@/assets/icons/header/avatar.png';
import type {
  HeaderNotification,
  HeaderSite,
  HeaderUser,
  HelpItem,
} from '@/components/layout/header/types';
import type { LeftMenuItem } from '@/components/layout/sidebar/LeftMenu';

/** 1depth(GNB) → 2depth → 3depth 샘플 메뉴 트리 */
export const sampleMenu: (LeftMenuItem & { children: LeftMenuItem[] })[] = [
  {
    id: 'operation',
    name: '운영관리',
    path: '/operation',
    children: [
      {
        id: 'site',
        name: '현장 관리',
        path: '/operation/site',
        children: [
          { id: 'site-list', name: '현장 목록', path: '/operation/site/list' },
          { id: 'site-register', name: '현장 등록', path: '/operation/site/register' },
        ],
      },
      {
        id: 'worker',
        name: '근로자 관리',
        path: '/operation/worker',
        children: [
          { id: 'worker-list', name: '근로자 목록', path: '/operation/worker/list' },
          { id: 'worker-education', name: '안전교육 이력', path: '/operation/worker/education' },
        ],
      },
      { id: 'equipment', name: '장비 현황', path: '/operation/equipment' },
    ],
  },
  {
    id: 'safety',
    name: '안전관리',
    path: '/safety',
    children: [
      {
        id: 'risk',
        name: '위험성평가',
        path: '/safety/risk',
        children: [
          { id: 'risk-list', name: '평가 목록', path: '/safety/risk/list' },
          { id: 'risk-register', name: '평가 등록', path: '/safety/risk/register' },
        ],
      },
      { id: 'permit', name: '작업허가', path: '/safety/permit' },
      { id: 'tbm', name: 'TBM 일지', path: '/safety/tbm' },
    ],
  },
  {
    id: 'monitoring',
    name: '모니터링',
    path: '/monitoring',
    children: [
      { id: 'sensor', name: '센서 현황', path: '/monitoring/sensor' },
      { id: 'cctv', name: 'CCTV', path: '/monitoring/cctv' },
    ],
  },
  {
    id: 'service',
    name: '서비스관리',
    path: '/service',
    children: [
      { id: 'notice', name: '공지사항', path: '/service/notice' },
      { id: 'inquiry', name: '문의 내역', path: '/service/inquiry' },
    ],
  },
  {
    id: 'system',
    name: '시스템관리',
    path: '/system',
    children: [
      { id: 'user', name: '사용자 관리', path: '/system/user' },
      { id: 'authority', name: '권한 관리', path: '/system/authority' },
      { id: 'menu', name: '메뉴 관리', path: '/system/menu' },
    ],
  },
];

export const sampleSites: HeaderSite[] = [
  { id: 'dasan', name: '남양주 다산지금A3BL민간참여 공공주택공사' },
  { id: 'goyang', name: '고양관광문화단지 공영주차장 건립공사' },
  { id: 'yangju', name: '양주은남일반산업단지 부지조성공사' },
  { id: 'anseong', name: '안성청사복합 통합공공임대주택' },
];

export const sampleFavorites = [
  { id: 'risk-register', title: '평가 등록', path: ['Home', '안전관리', '위험성평가', '평가 등록'] },
  { id: 'worker-list', title: '근로자 목록', path: ['Home', '운영관리', '근로자 관리', '근로자 목록'] },
  { id: 'sensor', title: '센서 현황', path: ['Home', '모니터링', '센서 현황'] },
  { id: 'permit', title: '작업허가', path: ['Home', '안전관리', '작업허가'] },
];

export const sampleNotifications: HeaderNotification[] = [
  {
    id: 'n1',
    category: '특보/비상근무',
    message: '강풍주의보가 발효되었습니다. 고소작업을 중지하고 자재를 고정해 주세요.',
    createdAt: '2024-05-20 12:34',
  },
  {
    id: 'n2',
    category: '센서 경보',
    message:
      'B동 3층 기울기 센서 값이 임계치를 넘었습니다. 현장 관리자는 즉시 확인해 주세요. 측정값은 2분 간격으로 갱신됩니다.',
    createdAt: '2024-05-20 11:02',
  },
  {
    id: 'n3',
    category: '작업허가',
    message: '화기작업 허가 요청 2건이 승인 대기 중입니다.',
    createdAt: '2024-05-20 09:15',
  },
];

export const sampleHelpItems: HelpItem[] = [
  {
    id: 'h1',
    category: '근로자',
    question: '근로자 일괄 등록이 가능한가요?',
    answer: '근로자 목록에서 엑셀 일괄 등록을 누르고 양식을 내려받아 작성한 뒤 업로드하면 됩니다.',
  },
  {
    id: 'h2',
    category: '근로자',
    question: '등록한 근로자가 보이지 않습니다.',
    answer: '검색 조건의 현장과 소속을 확인해 주세요. 퇴직 처리된 근로자는 기본 목록에 표시되지 않습니다.',
  },
  {
    id: 'h3',
    category: '근로자',
    question: '근로자 등록을 위해 연락처 중복체크 진행 시, 사용 불가능한 연락처라고 표시됩니다.',
    answer: '이미 다른 현장에 등록된 연락처입니다. 기존 현장에서 퇴직 처리 후 다시 등록해 주세요.',
  },
  {
    id: 'h4',
    category: '고객센터',
    question: '고객센터 연결 방법과 운영시간을 알려주세요.',
    answer:
      '고객센터 : 070-0000-0000\n운영시간 : 평일 09:00~18:00\n\n카카오톡 채널 상담과 홈페이지 내 채널톡으로도 문의할 수 있습니다.\n편하신 채널로 문의 남겨주시면 운영시간 내에 답변받아 보실 수 있습니다.',
  },
  {
    id: 'h5',
    category: '안전점검',
    question: '근로자 안전점검 등록 시 수정이나 삭제가 가능한가요?',
    answer: '승인 전에는 작성자가 수정하거나 삭제할 수 있습니다. 승인 후에는 관리자에게 반려를 요청해 주세요.',
  },
  {
    id: 'h6',
    category: '근로자',
    question: '근로자 퇴직처리 버튼이 눌리지 않습니다.',
    answer: '진행 중인 작업에 배정된 근로자는 배정을 해제한 뒤 퇴직 처리할 수 있습니다.',
  },
];

export const sampleUser: HeaderUser = {
  name: '송제로',
  company: '(주)리스크제로',
  avatar,
};
