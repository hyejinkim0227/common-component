/**
 * localStorage를 보다 편리하게 사용하기 위한 유틸리티 함수입니다.
 * 특정 스토리지 키와 그 안의 아이템 키를 사용하여 데이터를 가져오거나 설정할 수 있습니다.
 *
 * @param {string} storageKey - localStorage에서 사용될 기본 키입니다. 이 키 아래에 모든 데이터가 JSON 형태로 저장됩니다.
 * @param {string} [key] - storageKey 아래에 저장될 특정 아이템의 키입니다.
 * 이 값이 제공되지 않으면, getItem과 setItem은 아무 작업도 하지 않는 더미 함수를 반환합니다.
 * getItem(): 지정된 key에 해당하는 값을 반환하거나, key가 없으면 undefined를 반환합니다.
 * setItem(value): 지정된 key에 값을 저장합니다.
 *
 * const { getItem, setItem } = utilStorage(storageKey, key);
 */
const utilStorage = (storageKey: string, key?: string) => {
  const STORAGE_KEY = storageKey;
  const getStorage = () => {
    const item = localStorage.getItem(STORAGE_KEY);
    return item ? JSON.parse(item) : undefined;
  };

  if (key === undefined) {
    const getItem = () => undefined;
    const setItem = () => undefined;
    return { getItem, setItem };
  }

  const getItem = () => {
    const item = getStorage();
    return item?.[key];
  };

  const setItem = (value: any) => {
    const item = getStorage();
    if (!item) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ [key]: value }));
    } else {
      const newItem = { ...item, [key]: value };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(newItem));
    }
  };

  return { getItem, setItem };
};

export { utilStorage };
