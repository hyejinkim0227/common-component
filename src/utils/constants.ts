/** 코드 그룹 상수 (tb_cd_grp.cd_grp_id 매핑) */
export const CODE_GROUP = {
  /** 결재 상태 */
  APPRV_STATUS: 'APPRV_STATUS',
  /** 계약 유형 */
  CONTRACT_TYPE: 'CONTRACT_TYPE',
  /** 계약 상태 */
  CONTRACT_STATUS: 'CONTRACT_STATUS',
  /** 순회점검 주기 */
  ROUND_INSP_CYCLE: 'ROUND_INSP_CYCLE',
  /** 작업 형태 */
  WORK_FORM: 'WORK_FORM',
  /** 합동안전보건점검 주기 */
  JOINT_INSP_CYCLE: 'JOINT_INSP_CYCLE',
  /** 평가 수준 */
  EVAL_LEVEL: 'EVAL_LEVEL',
  /** 평가 구분 */
  ASSESS_TYPE: 'ASSESS_TYPE',
  /** 메뉴 그룹 유형 */
  MENU_GRP_TYPE: 'MENU_GRP_TYPE',
  /** 메뉴 유형 */
  MENU_TYPE: 'MENU_TYPE',
  /** URL 유형 */
  URL_TYPE: 'URL_TYPE',
  /** 언어 코드 */
  LANG: 'LANG',
  /** 사용자 상태 */
  USER_STATUS: 'USER_STATUS',
  /** 사용자 유형 */
  USER_TYPE: 'USER_TYPE',
  /** 사업장 유형 */
  SITE_TYPE: 'SITE_TYPE',
  /** 시설물 구분 */
  FACILITY_SECTION: 'FACILITY_SECTION',
  /** 건설사업 구분 */
  CONSTR_BIZ_SECTION: 'CONSTR_BIZ_SECTION',
  /** 이행점검 상태 */
  ACTION_INSP_STATUS: 'ACTION_INSP_STATUS',
  /** 재해 형태 */
  ACDNT_TYPE: 'ACDNT_TYPE',
  /** 작성주체 */
  WRITER_TYPE: 'WRITER_TYPE',
  /** 조치책임 */
  ACTION_USER: 'ACTION_USER',
  /** 알림 유형 */
  NOTI_TYPE: 'NOTI_TYPE',
  /** 위험 작업 */
  HAZ_WORK_KIND: 'HAZ_WORK_KIND',
  /** 허가구분 */
  HAZ_WORK_TYPE: 'HAZ_WORK_TYPE',
  /** 시정조치 유형 */
  CORR_ACTION_TYPE: 'CORR_ACTION_TYPE',
  /** 시정조치 상태 */
  CORR_ACTION_STATUS: 'CORR_ACTION_STATUS',
  /** 안전보건조치 장소 */
  SAFETY_HEALTH_ACTION_PLACE: 'SAFETY_HEALTH_ACTION_PLACE',
  /** 조치 상태 */
  ACTION_STATUS: 'ACTION_STATUS',
  /** 안전신문고 제보 유형 */
  SAFETY_REPORT_TYPE: 'SAFETY_REPORT_TYPE',
  /** 산업안전보건관리비 항목 */
  IND_SAFETY_MGT_COST_ITEM_TYPE: 'IND_SAFETY_MGT_COST_ITEM_TYPE',
  /** 비상모의훈련 구분 */
  EMERGENCY_TRAINING_SECTION: 'EMERGENCY_TRAINING_SECTION',
  /** 비상모의훈련 유형 */
  EMERGENCY_TRAINING_TYPE: 'EMERGENCY_TRAINING_TYPE',
  /** 사고 분류 */
  ACDNT_KIND: 'ACDNT_KIND',
  /** 사고 기인물 */
  ACDNT_CAUSE_OBJECT_TYPE: 'ACDNT_CAUSE_OBJECT_TYPE',
  /** 사고 피해규모 */
  ACDNT_DAMAGE_LEVEL: 'ACDNT_DAMAGE_LEVEL',
  /** 교육과정 */
  EDU_COURSE_TYPE: 'EDU_COURSE_TYPE',
  /** 대상유형 */
  EDU_TARGET_TYPE: 'EDU_TARGET_TYPE',
  /** 개별교육유형 */
  INDIV_EDU_TYPE: 'INDIV_EDU_TYPE',
  /** 비상연락망 구분 */
  EMERGENCY_CONTACT_TYPE: 'EMERGENCY_CONTACT_TYPE',
  /** 구성기준 및 임무 구분 */
  ORG_CRITERIA_TYPE: 'ORG_CRITERIA_TYPE',
  /** 체크리스트 답변 유형 */
  CHKLST_ANSWER_TYPE: 'CHKLST_ANSWER_TYPE',
  /** 기타 의무이행 유형 */
  ETC_DUTY_IMPL_TYPE: 'ETC_DUTY_IMPL_TYPE',
  /** 안전보건자료실 유형 */
  SAFETY_HEALTH_REPO_TYPE: 'SAFETY_HEALTH_REPO_TYPE',
  /** 시스템 변경 요청 유형 */
  SR_TYPE: 'SR_TYPE',
  /** 시스템 변경 요청 상태 */
  SR_STATUS: 'SR_STATUS',
  /** 안전보건관리계획서 상태 */
  SAFETY_PLAN_STATUS: 'SAFETY_PLAN_STATUS',
  /** 계약방식 */
  CONTRACT_METHOD: 'CONTRACT_METHOD',
} as const;

export const SITE_ZONE_CODE = {
  MAIN_SITE: 'MAIN_SITE',
  SUB_SITE1: 'SUB_SITE1',
  SUB_SITE2: 'SUB_SITE2',
  PIPE_SITE: 'PIPE_SITE',
};

export const PUBLIC_CORPORATION_SITE_POSSESSION_OPTIONS = [
  { label: '소유건물', value: '소유건물' },
  { label: '소유(자체가설)', value: '소유(자체가설)' },
  { label: '가설(사업소)', value: '가설(사업소)' },
  { label: '임차(일부)', value: '임차(일부)' },
  { label: '임차(전체)', value: '임차(전체)' },
];

/**
 * 사용자 유형 Enum (Runtime Constant)
 */
export const UserType = {
  /** 시스템 관리자 */
  ADMIN: 'ADMIN',
  /** 도급인 (원청) */
  PRIME_CNTR: 'PRIME_CNTR',
  /** 수급인 (협력사) */
  SUB_CNTR: 'SUB_CNTR',
} as const;

export type UserType = (typeof UserType)[keyof typeof UserType];

/**
 * SMS 인증 관련 상수
 */
export const SMS_VERIFICATION = {
  /** 인증 유효 시간 (분) */
  EXPIRE_MINUTES: 5,
  /** 인증번호 자릿수 */
  CODE_LENGTH: 6,
  /** 전화번호 최소 자릿수 */
  PHONE_MIN_LENGTH: 10,
} as const;
