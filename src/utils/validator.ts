// 제거예정
export const isRequiredForm = (
  refs: any[],
  globalMessage: string = '필수 입력 입니다.',
): boolean => {
  let isValid = true;

  refs.forEach((item) => {
    if (!item || !(item.ref?.current || item?.current)) return;
    const value = item.ref?.current?.value || item.current?.value;
    if (
      value === false ||
      value === undefined ||
      value === null ||
      (typeof value === 'string' && value.trim() === '') ||
      (Array.isArray(value) && value.length === 0)
    ) {
      // 값이 없으면 에러 메시지 설정 item.ref를 통해 error전달
      if (item.ref?.current?.setError) {
        const msg = item.message || globalMessage;
        item.ref.current.setError(msg);
      }
      // 값이 없으면 에러 메시지 설정 item.ref를 통해 error전달
      if (item.current?.setError) {
        const msg = item.message || globalMessage;
        item.current.setError(msg);
      }
      isValid = false;
    } else {
      // 값이 존재하면 에러 초기화
      if (item.ref?.current?.setError) {
        item.ref.current.setError(null);
      }
      if (item.current?.setError) {
        item.current.setError(null);
      }
    }
  });

  return isValid;
};

export const VALIDENUM = {
  phone: {
    regex:
      /^(01[0-9]-\d{3,4}-\d{4}|01[0-9]\d{7,8}|0(2|[3-6][0-9])-\d{3,4}-\d{4}|0(2|[3-6][0-9])\d{7,8})$/,
    message: '올바른 연락처 형식으로 입력해 주세요.',
  },
  numSpecial: {
    // 숫자와 특수문자만 허용
    regex: /^[0-9!\"#$%&'()*+,\-./:;<=>?@[\\\]^_`{|}~]+$/,
    message: '숫자와 특수문자만 입력할 수 있습니다.',
  },
  email: {
    regex:
      /^(?:[a-zA-Z0-9!#$%&'*+/=?^_`{|}~-]+(?:\.[a-zA-Z0-9!#$%&'*+/=?^_`{|}~-]+)*|"[^\r\n"]+")@(?:[a-zA-Z0-9-]+\.)+[a-zA-Z]{2,}$/,
    message: '올바른 이메일 주소를 입력해 주세요.',
  },
  cron: {
    regex:
      /^(\*|([0-9]|1[0-9]|2[0-9]|3[0-9]|4[0-9]|5[0-9])|\*\/([0-9]|1[0-9]|2[0-9]|3[0-9]|4[0-9]|5[0-9])) (\*|([0-9]|1[0-9]|2[0-3])|\*\/([0-9]|1[0-9]|2[0-3])) (\*|([1-9]|1[0-9]|2[0-9]|3[0-1])|\*\/([1-9]|1[0-9]|2[0-9]|3[0-1])) (\*|([1-9]|1[0-2])|\*\/([1-9]|1[0-2])) (\*|([0-6])|\*\/([0-6]))$/,
    message: '올바른 크론 표현식을 입력해 주세요.',
  },
  password: {
    regex: /^(?=.*[a-zA-Z])(?=.*[0-9])(?=.*[!@#$%])[a-zA-Z0-9!@#$%]{8,15}$/,
    message:
      '영문, 숫자, 특수문자(!,@,#,$,%)를 모두 포함한 8~15자리로 입력해 주세요.',
  },
  userId: {
    regex: /^[a-zA-Z0-9]{4,12}$/,
    message: '아이디는 4~12자 영문 또는 숫자로 구성되어야 합니다.',
  },
  url: {
    regex: /^(https?:\/\/)([\da-z.-]+)\.([a-z.]{2,6})([/\w .-]*)*\/?$/,
    message: '올바른 URL 형식이 아닙니다.',
  },
  date: {
    regex: /^\d{4}-\d{2}-\d{2}$/,
    message: '형식은 YYYY-MM-DD 이어야 합니다.',
  },
  brthdy: {
    regex: /^\d{4}(0[1-9]|1[0-2])(0[1-9]|[12][0-9]|3[01])$/,
    message: '올바른 생년월일을 입력해 주세요. 형식은 YYYYMMDD 이어야 합니다.',
  },
  color: {
    regex: /^#([0-9A-Fa-f]{3}|[0-9A-Fa-f]{6})$/,
    message: '올바른 HEX 컬러 코드를 입력해 주세요. 예: #000, #1a2b3c',
  },
  license: {
    regex: /^[0-9]{10}$/,
    message: '사업자 등록번호는 ‘-’를 제외한 숫자 10자리로 입력해 주세요.',
  },
  coTelNo: {
    regex: /^[0-9]{9,11}$/,
    message: '회사번호는 ‘-‘를 제외한 숫자 9~11자리로 입력해 주세요.',
  },
  /**
   * 메뉴명: 한글 / 영문 / 숫자 / 한자(U+4E00~U+9FFF, 호환한자 U+F900~U+FAFF)
   * 및 특수문자 ( ) · , _ / - 허용 (1~50자)
   *
   * 가운뎃점은 U+00B7(·)만 허용한다. HWP 등에서 붙여넣을 때 섞여 들어오는
   * 조합용 자모 아래아(U+119E)는 화면에 거의 보이지 않고 검색도 어긋나므로 차단한다.
   * 백엔드 MenuRegDto / MenuModDto 의 @Pattern 과 동일 규칙이라 함께 수정해야 한다.
   */
  menuName: {
    regex: /^[가-힣a-zA-Z0-9一-鿿豈-﫿 ()·,_/-]{1,50}$/,
    message:
      '메뉴명은 50자 이하로 입력해 주세요 (사용 가능한 특수문자 ( ) · , _ / -)',
  },
};

export const isNotEmpty = (value: any): boolean => {
  return !(value === null || value === undefined);
};

/**
 * 비밀번호 유효성 검증
 * 영문, 숫자, 특수문자(!,@,#,$,%)를 모두 포함한 8~15자리
 */
export const validPasswordRule = (password: string): boolean => {
  return VALIDENUM.password.regex.test(password);
};

/***
 * 함수로 할 경우 isValid = function, message = "" 값은 필수로 반환해줄것
 */
export function validateInput(value: any, validator: any): any {
  if (!isNotEmpty(value)) {
    return false;
  }

  if (
    !validator &&
    (typeof validator !== 'object' || typeof validator !== 'function')
  ) {
    throw new Error('validator는 객체 형식이어야 합니다.');
  }

  if (validator.regex instanceof RegExp) {
    const { regex, message } = validator;
    return regex.test(value)
      ? { isValid: true, message: '' }
      : { isValid: false, message };
  } else if (typeof validator === 'function') {
    return validator(value);
  }

  throw new Error('validator.regex는 RegExp 또는 함수여야 합니다.');
}

// 제거예정
export function isValidForm(
  formRef: React.RefObject<HTMLFormElement>,
): boolean {
  if (!formRef.current) {
    return false;
  }
  const elements = formRef.current.querySelectorAll(
    "input, select, textarea, [role='combobox']",
  );
  const isFormValid = Array.from(elements).every(
    (el) => (el as HTMLElement).dataset.valid !== 'false',
  );

  return isFormValid;
}
