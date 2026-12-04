/**
 * 숫자 포맷 (숫자만)
 * @param {string | number} value
 * @returns {string} 숫자만 남은 문자열
 */
export const formatNumber = (
  value: string | number | null | undefined,
): string => {
  if (value === null || value === undefined) return '';
  return String(value).replace(/[^0-9]/g, '');
};

/**
 * 언어 포맷 (한글,숫자만)
 * @param {string | number} value
 * @returns {string} 한글,숫자만 남은 문자열
 */
export const formatKor = (
  value: string | number | null | undefined,
): string => {
  if (value === null || value === undefined) return '';
  return String(value).replace(/[^ㄱ-ㅎ가-힣0-9]/g, '');
};

/**
 * 언어 포맷 (영문,숫자만)
 * @param {string | number} value
 * @returns {string} 영문,숫자만 남은 문자열
 */
export const formatEng = (
  value: string | number | null | undefined,
): string => {
  if (value === null || value === undefined) return '';
  return String(value).replace(/[^a-zA-Z0-9]/g, '');
};

/**
 * 숫자 포맷 (천단위 쉼표)
 * @param {string | number} value
 * @returns {string} '###,###,###' 또는 '0'
 */
export const formatComma = (
  value: string | number | null | undefined,
): string => {
  const numericString =
    typeof value === 'string' ? value.replace(/[^0-9]/g, '') : value;

  if (!numericString || Number.isNaN(Number(numericString))) return '';

  return new Intl.NumberFormat().format(Number(numericString));
};

/**
 * 건수 포맷 (천단위 쉼표)
 *
 * formatComma 와의 차이:
 * - 0 을 '0' 으로 유지한다 (formatComma 는 ''). 건수는 0 도 표기해야 한다.
 * - 로케일을 'ko-KR' 로 고정해 브라우저 로케일과 무관하게 쉼표로 끊는다.
 *   (인자 없는 toLocaleString 은 de-DE 에서 '1.234', en-IN 에서 '1,23,456' 이 된다)
 * - 서버가 숫자를 문자열로 내려줘도 Number 로 변환해 포맷한다.
 *
 * @param {string | number} value
 * @returns {string} '###,###,###' / 값이 없거나 숫자가 아니면 ''
 */
export const formatCount = (
  value: string | number | null | undefined,
): string => {
  if (value === null || value === undefined || value === '') return '';

  const num = Number(value);
  if (Number.isNaN(num)) return '';

  return num.toLocaleString('ko-KR');
};

/**
 * 입력값에서 숫자만 추출하고 전화번호 형식으로 변환
 * - 서울(02): 02-XXXX-XXXX (10자리) 또는 02-XXX-XXXX (9자리)
 * - 기타 지역/휴대폰: XXX-XXXX-XXXX (11자리) 또는 XXX-XXX-XXXX (10자리)
 * - 하이픈 포함 포맷
 * - 숫자가 부족하면 입력된 만큼만 포맷 시도
 */
export const formatPhoneNumber = (
  value: string | number | null | undefined,
): string => {
  if (typeof value !== 'string' && typeof value !== 'number') return '';

  // 숫자만 추출
  const numeric = String(value)
    .replace(/[^0-9]/g, '')
    .slice(0, 11);

  const length = numeric.length;

  // 서울 지역번호 (02)인 경우: 2-4-4 또는 2-3-4 형식
  if (numeric.startsWith('02')) {
    if (length < 3) {
      return numeric;
    } else if (length < 6) {
      return `${numeric.slice(0, 2)}-${numeric.slice(2)}`;
    } else if (length < 10) {
      // 02-XXX-XXXX (9자리 이하)
      return `${numeric.slice(0, 2)}-${numeric.slice(2, 5)}-${numeric.slice(5)}`;
    } else {
      // 02-XXXX-XXXX (10자리)
      return `${numeric.slice(0, 2)}-${numeric.slice(2, 6)}-${numeric.slice(6)}`;
    }
  }

  // 기타 지역번호/휴대폰 (3자리): 3-4-4 또는 3-3-4 형식
  if (length < 4) {
    return numeric;
  } else if (length < 7) {
    return `${numeric.slice(0, 3)}-${numeric.slice(3)}`;
  } else if (length < 11) {
    // XXX-XXX-XXXX (10자리 이하)
    return `${numeric.slice(0, 3)}-${numeric.slice(3, 6)}-${numeric.slice(6)}`;
  } else {
    // XXX-XXXX-XXXX (11자리)
    return `${numeric.slice(0, 3)}-${numeric.slice(3, 7)}-${numeric.slice(7)}`;
  }
};

/**
 * 입력값에서 숫자만 추출하고 날짜 형식(YYYY-MM-DD)으로 변환 (입력용)
 * - 하이픈 포함 포맷
 * - 숫자가 부족하면 입력된 만큼만 포맷 시도
 * - 최대 8자리까지 지원
 */
export const formatDate = (
  value: string | number | null | undefined,
): string => {
  if (typeof value !== 'string' && typeof value !== 'number') return '';

  // 숫자만 추출하여 최대 8자리까지 사용
  const numeric = String(value)
    .replace(/[^0-9]/g, '')
    .slice(0, 8);

  const length = numeric.length;

  if (length < 5) {
    // 연도 4자리가 완성되지 않았으면 그대로 반환
    return numeric;
  } else if (length < 7) {
    // 연도 4자리와 월 부분만 있는 경우 (예: "YYYY-M" 또는 "YYYY-MM")
    return `${numeric.slice(0, 4)}-${numeric.slice(4)}`;
  } else {
    // 연도, 월, 일이 모두 있는 경우 (예: "YYYY-MM-D" 또는 "YYYY-MM-DD")
    return `${numeric.slice(0, 4)}-${numeric.slice(4, 6)}-${numeric.slice(6)}`;
  }
};

/**
 * 입력값에서 숫자만 추출하고 사업자등록번호 형식(XXX-XX-XXXXX)으로 변환
 * - 하이픈 포함 포맷
 * - 숫자가 부족하면 입력된 만큼만 포맷 시도
 * - 최대 10자리까지 지원
 */
export const formatLicenseNumber = (
  value: string | number | null | undefined,
): string => {
  if (typeof value !== 'string' && typeof value !== 'number') return '';

  const numeric = String(value)
    .replace(/[^0-9]/g, '')
    .slice(0, 10);

  const length = numeric.length;

  if (length < 4) {
    return numeric;
  } else if (length < 6) {
    // XXX-XX 형식
    return `${numeric.slice(0, 3)}-${numeric.slice(3)}`;
  } else if (length < 8) {
    // XXX-XX-XX 형식
    return `${numeric.slice(0, 3)}-${numeric.slice(3, 5)}-${numeric.slice(5)}`;
  } else {
    // XXX-XX-XXXXX 형식 (완성된 사업자등록번호)
    return `${numeric.slice(0, 3)}-${numeric.slice(3, 5)}-${numeric.slice(5)}`;
  }
};

/**
 * 날짜/시간 문자열을 YYYY-MM-DD 형식으로 변환(표기용)
 * @param {string | Date} value - 날짜 문자열 또는 Date 객체
 * @returns {string} 'YYYY-MM-DD' 형식의 문자열
 */
export const formatDateDisplay = (
  value: string | Date | null | undefined,
): string => {
  if (!value) return '';
  const date = typeof value === 'string' ? new Date(value) : value;
  if (Number.isNaN(date.getTime())) return '';
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
};

/**
 * 날짜/시간 문자열을 YYYY-MM-DD HH:mm 형식으로 변환(표기용)
 * @param {string | Date} value - 날짜 문자열 또는 Date 객체
 * @returns {string} 'YYYY-MM-DD HH:mm' 형식의 문자열
 */
export const formatDateTimeDisplay = (
  value: string | Date | null | undefined,
): string => {
  if (!value) return '';
  const date = typeof value === 'string' ? new Date(value) : value;
  if (Number.isNaN(date.getTime())) return '';
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  const hours = String(date.getHours()).padStart(2, '0');
  const minutes = String(date.getMinutes()).padStart(2, '0');
  return `${year}-${month}-${day} ${hours}:${minutes}`;
};

/**
 * 날짜와 12시간제 시간을 ISO timestamp 형식으로 변환
 * @param {string} date - 날짜 문자열 (예: "2026-01-08T00:00:00" 또는 "2026-01-08")
 * @param {string} time - 12시간제 시간 문자열 (예: "03:00 pm", "09:30 am")
 * @returns {string} ISO timestamp 형식 문자열 (예: "2026-01-08T15:00:00")
 */
export const formatToTimestamp = (
  date: string | null | undefined,
  time: string | null | undefined,
): string => {
  if (!date || !time) return '';

  // 날짜에서 YYYY-MM-DD 부분만 추출
  const dateOnly = date.includes('T') ? date.split('T')[0] : date;

  // 12시간제를 24시간제로 변환 (예: "03:00 pm" -> "15:00")
  const timeParts = time.match(/(\d{1,2}):(\d{2})\s*(am|pm)/i);
  if (!timeParts) {
    // am/pm 형식이 아니면 그대로 사용
    return `${dateOnly}T${time}:00`;
  }

  let hours = Number.parseInt(timeParts[1], 10);
  const minutes = timeParts[2];
  const period = timeParts[3].toLowerCase();

  if (period === 'pm' && hours !== 12) {
    hours += 12;
  } else if (period === 'am' && hours === 12) {
    hours = 0;
  }

  const hoursStr = hours.toString().padStart(2, '0');
  return `${dateOnly}T${hoursStr}:${minutes}:00`;
};
