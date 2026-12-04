import { createJSONStorage } from 'zustand/middleware';

/**
 * customStorage 객체는 localStorage를 사용하여 데이터를 저장, 가져오기, 삭제할 때의
 * 커스텀 로직을 정의한 객체입니다.
 *
 * @property {Function} getItem - localStorage에서 키를 사용해 값을 가져옵니다.
 * @property {Function} setItem - localStorage에 키-값 쌍을 저장합니다.
 * @property {Function} removeItem - localStorage에서 키에 해당하는 값을 삭제합니다.
 */
const customStorage = (storage = localStorage) => {
  return {
    /**
     * storage에서 지정된 키의 값을 가져옵니다.
     *
     * @param {string} key - 값을 가져올 키
     * @returns {?any} - 키에 해당하는 값 또는 null
     */
    getItem: (key) => {
      try {
        const value = storage.getItem(key);
        return value ? JSON.parse(value) : null;
      } catch (e) {
        console.error('Error getting item from localStorage:', e);
        return null;
      }
    },

    /**
     * storage에 특정 키와 해당 값을 저장합니다.
     *
     * @param {string} key - 저장할 키
     * @param {any} value - 저장할 값
     */
    setItem: (key, value) => {
      try {
        storage.setItem(key, JSON.stringify(value));
      } catch (e) {
        console.error('Error setting item to storage:', e);
      }
    },

    /**
     * storage에서 지정된 키에 해당하는 값을 삭제합니다.
     *
     * @param {string} key - 삭제할 키
     */
    removeItem: (key) => storage.removeItem(key),
  };
};

/**
 * persistOptions 객체는 Zustand 상태를 localStorage에 저장하고
 * 불러오기 위해 사용하는 설정 객체입니다.
 *
 * @property {Object} storage - 상태를 저장할 저장소로, customStorage를 사용합니다.
 * @property {Function} serialize - 상태를 JSON 문자열로 직렬화합니다.
 * @property {Function} deserialize - JSON 문자열을 상태 객체로 역직렬화합니다.
 */
const persistOptions = {
  storage: createJSONStorage(() => customStorage()),
  serialize: (state) => JSON.stringify(state),
  deserialize: (str) => JSON.parse(str),
};

/**
 * 기본 persist 옵션에 추가 옵션을 확장하여 커스텀 persist 옵션을 생성합니다.
 *
 * @param {{serviceStorage: Storage}} options - 기본 persist 옵션과 병합할 추가 옵션
 * @param {Object} [options.storage] - 커스텀 스토리지 구현체
 * @param {Function} [options.serialize] - 커스텀 직렬화 함수
 * @param {Function} [options.deserialize] - 커스텀 역직렬화 함수
 * @param {string[]} [options.whitelist] - 유지할 상태 속성 목록
 * @param {string[]} [options.blacklist] - 제외할 상태 속성 목록
 * @returns {Object} 기본 옵션과 커스텀 옵션이 병합된 persist 옵션 객체
 */
const customPersistOptions = (options) => {
  return {
    storage: createJSONStorage(() =>
      customStorage(options.serviceStorage || localStorage),
    ),
    serialize: (state) => JSON.stringify(state),
    deserialize: (str) => JSON.parse(str),
    ...options,
  };
};

export { persistOptions, customPersistOptions };
