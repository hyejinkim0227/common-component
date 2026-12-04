import { useTabDraft } from '@/components/layout/navigation/PageTab/draftContext';
import { useEffect, useMemo, useRef, useState } from 'react';

type ValidationRules = {
  requiredObj: Record<string, string>;
  validateObj: Record<string, { regex: RegExp; message: string }>;
};

export const useForm = (formData: any = {}) => {
  const initialDataRef = useRef<any>(formData);
  const initialFormError = useRef<any>(
    Object.fromEntries(Object.keys(formData).map((key) => [key, ''])),
  );
  const [data, setFormData] = useState<any>(formData);
  const [error, setErrorData] = useState(initialFormError.current);
  const validationRulesRef = useRef<ValidationRules>({
    requiredObj: {},
    validateObj: {},
  });

  // 탭 드래프트 기능 (useTabDraft가 있으면 자동으로 드래프트 저장/복원)
  const tabDraft = useTabDraft();
  const hasRestoredDraftRef = useRef(false); // 드래프트 복원 여부 추적
  const dataRef = useRef(data); // 최신 데이터 참조용
  const tabDraftRef = useRef(tabDraft); // 최신 tabDraft 참조용

  // 탭 드래프트는 탭 단위 단일 키(pageDraft:${tabId})라, 같은 탭의 다른 폼(예: 모달)이
  // 부모 폼 드래프트를 통째로 복원하면 엉뚱한 값으로 덮인다(수정 모달의 기존 입력값 소실).
  // 초기 폼에 존재하는 key만 추려 복원해, 키가 다른 폼끼리는 서로의 드래프트에 영향받지 않게 한다.
  const pickDraftForThisForm = (draft: any): Record<string, any> | null => {
    if (!draft || typeof draft !== 'object') return null;
    const initialKeys = Object.keys(initialDataRef.current ?? {});
    const picked: Record<string, any> = {};
    for (const key of initialKeys) {
      if (Object.prototype.hasOwnProperty.call(draft, key)) {
        picked[key] = draft[key];
      }
    }
    // 초기 폼과 겹치는 key가 하나도 없으면 다른 폼의 드래프트 → 복원하지 않음
    return Object.keys(picked).length > 0 ? picked : null;
  };

  // ref 업데이트
  useEffect(() => {
    dataRef.current = data;
    tabDraftRef.current = tabDraft;
  }, [data, tabDraft]);

  // 탭 마운트 시 드래프트 복원 (F5 새로고침은 제외)
  // reset() 함수 내에서 드래프트를 확인하므로 여기서는 복원하지 않음
  // 단, reset()이 호출되지 않는 경우를 대비해 백업으로 복원
  useEffect(() => {
    if (tabDraft && !hasRestoredDraftRef.current) {
      // F5 새로고침인지 확인
      const wasReload = sessionStorage.getItem('pageTab-wasReload') === 'true';

      // F5 새로고침이고 현재 활성 탭이면 드래프트 복원 건너뛰기
      // 비활성 탭이면 새로고침이어도 드래프트 복원
      const shouldSkipRestore = wasReload && tabDraft.isActive;

      if (!shouldSkipRestore) {
        const timeoutId = setTimeout(() => {
          // 아직 복원되지 않았고 reset()도 호출되지 않았다면 복원
          if (!hasRestoredDraftRef.current) {
            const restoredDraft = tabDraft.restoreDraft();
            const picked = pickDraftForThisForm(restoredDraft);
            if (picked) {
              hasRestoredDraftRef.current = true;
              setFormData((prev: any) => ({ ...prev, ...picked }));
            }
          }
        }, 200); // reset() 호출 후에도 복원되지 않았으면 복원

        return () => clearTimeout(timeoutId);
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []); // 마운트 시에만 실행

  // 탭이 비활성화될 때 드래프트 저장
  useEffect(() => {
    if (!tabDraft) return;

    const handleTabInactive = (event: any) => {
      if (event.detail.tabId === tabDraft.tabId) {
        // 현재 폼 데이터를 드래프트로 저장
        tabDraft.saveDraft(data);
        // 드래프트 저장 후 복원 플래그 리셋 (다시 비활성화될 때 복원 가능하도록)
        hasRestoredDraftRef.current = false;
      }
    };

    window.addEventListener('tab-inactive', handleTabInactive);
    return () => {
      window.removeEventListener('tab-inactive', handleTabInactive);
    };
  }, [tabDraft, data]);

  // 컴포넌트 언마운트 시 드래프트 저장 (페이지 완전히 벗어날 때)
  useEffect(() => {
    return () => {
      // 언마운트될 때 최신 데이터를 드래프트로 저장
      if (tabDraftRef.current && dataRef.current) {
        tabDraftRef.current.saveDraft(dataRef.current);
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []); // 빈 배열 - 마운트/언마운트 시에만 실행

  // 유효성 규칙 설정
  const setValidationRules = (requiredObj: any = {}, validateObj: any = {}) => {
    validationRulesRef.current = { requiredObj, validateObj };
  };

  // 단일 필드 유효성 검사
  const validateField = (key: string, value: any) => {
    const { requiredObj, validateObj } = validationRulesRef.current;
    let errorMessage = '';

    // 필수 입력 검증
    if (requiredObj[key]) {
      if (!value || (Array.isArray(value) && value.length === 0)) {
        errorMessage = requiredObj[key];
      }
    }

    // 정규식 검증 (필수 입력 에러가 없고, validateObj에 해당 키가 있는 경우)
    if (!errorMessage && validateObj[key]) {
      const { regex, message } = validateObj[key];
      if (Array.isArray(value)) {
        if (!value.every((item) => regex.test(item))) {
          errorMessage = message;
        }
      } else if (!regex.test(value)) {
        errorMessage = message;
      }
    }

    return errorMessage;
  };

  // 데이터 업데이트: 특정 key의 값을 value로 업데이트
  const update = (key: string, value: any, callback?: () => void) => {
    setFormData((prevData: any) => {
      const newData = { ...prevData, [key]: value };
      // 실시간 유효성 검사
      const errorMessage = validateField(key, value);
      setErrorData((prev: any) => ({ ...prev, [key]: errorMessage }));
      return newData;
    });

    if (callback) {
      callback();
    }
  };

  // 속성 값이 배열인 경우, 마지막에 값 push
  const push = (key: string, value: any) => {
    setFormData((prevData: any) => {
      const newData = { ...prevData, [key]: [...prevData[key], value] };
      // 실시간 유효성 검사
      const errorMessage = validateField(key, newData[key]);
      setErrorData((prev: any) => ({ ...prev, [key]: errorMessage }));
      return newData;
    });
  };

  // 속성 값이 배열인 경우, index값 제거
  const splice = (key: string, index: number) => {
    setFormData((prevData: any) => {
      const newArray = prevData[key].filter((_: any, i: number) => i !== index);
      const newData = { ...prevData, [key]: newArray };
      // 실시간 유효성 검사
      const errorMessage = validateField(key, newData[key]);
      setErrorData((prev: any) => ({ ...prev, [key]: errorMessage }));
      return newData;
    });
  };

  // 특정 필드 제거
  const remove = (key: string) => {
    setFormData((prevData: any) => {
      const { [key]: _, ...rest } = prevData;
      setErrorData((prev: any) => {
        const { [key]: _, ...restError } = prev;
        return restError;
      });
      return rest;
    });
  };

  // 데이터 초기화
  // reset() : 최초 데이터로 초기화 (드래프트가 있으면 드래프트 우선)
  // reset(newData) : 새로운 데이터로 덮어쓰기 (드래프트 무시)
  const reset = (newData?: any) => {
    // F5 새로고침인지 확인
    const wasReload = sessionStorage.getItem('pageTab-wasReload') === 'true';

    let dataToUse;

    // newData가 명시적으로 전달되었으면 그것을 사용 (드래프트 무시)
    if (newData !== undefined) {
      dataToUse = newData;
      // 명시적으로 새 데이터를 설정했으므로 드래프트 복원 방지
      hasRestoredDraftRef.current = true;
    } else {
      // newData가 없으면 드래프트 또는 초기값 사용
      // 드래프트가 있으면 드래프트를 우선 사용 (사용자가 작성 중이던 내용 보존)
      // 단, F5 새로고침이고 활성 탭인 경우만 드래프트 복원하지 않음 (비활성 탭은 복원)
      const shouldSkipRestore = wasReload && tabDraft?.isActive;

      if (tabDraft && !shouldSkipRestore && !hasRestoredDraftRef.current) {
        const restoredDraft = tabDraft.restoreDraft();
        const picked = pickDraftForThisForm(restoredDraft);
        if (picked) {
          // 초기 폼 기준으로 병합 — 드래프트에 없는 key는 초기값 유지
          dataToUse = { ...initialDataRef.current, ...picked };
          hasRestoredDraftRef.current = true;
        } else {
          dataToUse = initialDataRef.current;
        }
      } else {
        dataToUse = initialDataRef.current;
      }
    }

    const clonedFormData = structuredClone(dataToUse);
    const clonedErrorData = structuredClone(initialFormError.current);

    setFormData(clonedFormData);
    setErrorData(clonedErrorData);
    validationRulesRef.current = { requiredObj: {}, validateObj: {} }; // 유효성 규칙 초기화
  };

  // 정규식 및 필수 입력 검증
  const checkValidate = (requiredObj: any, validateObj?: any) => {
    let isValid = true;
    const newError: any = {};

    // 유효성 규칙 업데이트
    setValidationRules(requiredObj, validateObj);

    // 필수 입력 검증
    for (const key in requiredObj) {
      const errorMessage = validateField(key, data[key]);
      newError[key] = errorMessage;
      if (errorMessage) isValid = false;
    }

    // 정규식 유효성 검증
    for (const key in validateObj) {
      if (newError[key]) continue; // 이미 필수 입력 에러가 있으면 스킵
      const errorMessage = validateField(key, data[key]);
      newError[key] = errorMessage;
      if (errorMessage) isValid = false;
    }

    setErrorData((prev: any) => ({ ...prev, ...newError }));
    return isValid;
  };

  // 파라미터 문자열: data 객체의 key/value를 URL 쿼리 스트링 형식으로 변환 (빈 값은 제외)
  const params = useMemo(() => {
    const searchParams = new URLSearchParams();

    Object.entries(data).forEach(([key, value]: [string, any]) => {
      if (value !== undefined && value !== '') {
        searchParams.append(key, value);
      }
    });

    return searchParams.toString();
  }, [data]);

  return {
    data, // 현재 폼의 상태 객체
    update, // 특정 필드(key)의 값을 갱신하는 함수
    push, // 배열 필드에 값을 추가하는 함수
    splice, // 배열 필드에서 특정 인덱스를 제거하는 함수
    remove, // 특정 필드를 폼 상태에서 제거하는 함수
    reset, // 폼 상태를 초기값 또는 전달받은 값으로 재설정하는 함수
    setFormData, // 폼 상태를 직접 설정하는 함수 (주의해서 사용할 것)
    params, // 폼 데이터를 기반으로 생성된 URL 쿼리 스트링
    error, // 각 필드의 에러 메시지 상태 객체
    setErrorData, // 에러 상태를 직접 설정하는 함수
    checkValidate, // 필수값 및 정규식 유효성 검증 함수
    setValidationRules, // 유효성 규칙 설정 함수
  };
};

export const useCrud = (listData: any = []) => {
  const initialDataRef = useRef<any>(listData);
  const initialForm = useRef<any>(
    listData.length > 0
      ? Object.fromEntries(Object.keys(listData[0]).map((key) => [key, '']))
      : {},
  );
  const [data, setData] = useState<any>(listData);
  const [errors, setErrors] = useState(
    listData.map(() =>
      Object.fromEntries(
        Object.keys(initialForm.current).map((key) => [key, '']),
      ),
    ),
  ); // Initialize errors with the same structure as data

  // 데이터 추가: 새로운 데이터를 배열에 추가
  const create = (formData?: any, insert?: string) => {
    if (insert === 'append') {
      setData((prevData: any) => [
        ...prevData,
        formData || initialForm?.current,
      ]);
    } else {
      setData((prevData: any) => [
        formData || initialForm?.current,
        ...prevData,
      ]);
    }
  };

  // 데이터 찾기: 값이 정확히 일치하는 데이터 검색
  const find = (key: string, value: any) => {
    return data.find((item: any) => item[key] === value);
  };

  // 데이터 필터 : 해당 키에 값이 일치하는 데이터 반환 option = {key:value,...}
  // filter({title:state,})
  const filter = (option: any) => {
    setData(
      initialDataRef.current.filter((item: any) =>
        Object.entries(option).every(([key, value]: [string, any]) =>
          String(item[key] ?? '').includes(value),
        ),
      ),
    );
  };

  // id? 고유 키값 지정하도록!
  // 데이터 수정: formData의 id와 일치하는 데이터를 업데이트
  const update = (key: string, formData: any) => {
    setData((prevData: any) => {
      return prevData.map((item: any) =>
        item[key] === formData[key] ? { ...item, ...formData } : item,
      );
    });
  };

  const updateForm = (index: number, key: string, value: any) => {
    setData((prevData: any) =>
      prevData.map((item: any, i: number) =>
        i === index ? { ...item, [key]: value } : item,
      ),
    );
  };

  // 데이터 삭제: formData의 id와 일치하는 데이터 제거(상태 변경)
  const remove = (key: string, formDatas: any, index?: number) => {
    setData((prevData: any) => {
      if (Array.isArray(formDatas)) {
        const keyValues = new Set(formDatas.map((obj: any) => obj[key]));
        return prevData.filter((item: any) => !keyValues.has(item[key]));
      } else if (index !== undefined) {
        return prevData.filter((_: any, i: number) => i !== index);
      } else {
        return prevData.filter((item: any) => item[key] !== formDatas[key]);
      }
    });

    // Update errors when a row is removed
    setErrors((prevErrors: any) =>
      prevErrors.filter((_: any, i: number) => i !== index),
    );
  };

  // 데이터 초기화
  // reset() : useCrud(init) 선언 초기값으로 변경
  // reset(newData) : 데이터 덮어쓰기 (reset() === init)
  // reset(newData,true) : 데이터 덮어쓰고, 초기값도 변경 (reset() === newData)
  const reset = (newData?: any, record = false) => {
    setData(structuredClone(newData || initialDataRef.current));
    if (record) initialDataRef.current = newData;
  };

  // 사용 시: api(url, { body: getBodyData() })
  const getBody = () => JSON.stringify(data);

  // 정규식 및 필수 입력 검증
  const validateItems = (requiredObj: any, validateObj?: any) => {
    let isValid = true;
    const newErrors = data.map((item: any) => {
      const itemErrors: any = {};

      // 필수 입력 검증
      for (const key in requiredObj) {
        if (
          !item[key] ||
          (Array.isArray(item[key]) && item[key].length === 0)
        ) {
          itemErrors[key] = requiredObj[key];
          isValid = false;
        } else {
          itemErrors[key] = '';
        }
      }

      // 정규식 유효성 검증
      for (const key in validateObj) {
        const { regex, message } = validateObj[key];
        const fieldValue = item[key];

        // 필수 입력 에러가 이미 있으면 정규식 검증은 스킵
        if (itemErrors[key]) continue;

        if (!regex.test(fieldValue)) {
          itemErrors[key] = message;
          isValid = false;
        } else {
          itemErrors[key] = '';
        }
      }

      return itemErrors;
    });

    setErrors(newErrors); // Update error state
    return { isValid, errors: newErrors };
  };

  const setErrorData = (newErrors: any) => {
    setErrors(newErrors);
  };

  return {
    data,
    create,
    find,
    filter,
    update,
    updateForm,
    remove,
    reset,
    setData,
    getBody,
    validateItems, // 정규식 검증 함수 추가
    errors, // Error state
    setErrorData,
  };
};
