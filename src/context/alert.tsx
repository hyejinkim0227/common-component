/**
 *
 * 함수는 모달 형태의 경고창을 띄워 사용자가 확인 버튼 또는 취소 버튼을 클릭할 때까지 대기
 *
 * 사용 예시:
 * const { Alert } = useAlert();
 * const handler = async () => {
 *   const result = await Alert(
 *     "선택한 메뉴를 삭제 하시겠습니까?",
 *     "상위 메뉴 삭제 시 하위 메뉴도 함께 삭제되며, 되돌릴 수 없습니다.",
 *     { submit: "저장", cancel: "취소" }
 *   );
 *   // result 값은 true (확인 클릭) 또는 false (취소 클릭)를 반환
 *   if(result){...}
 * }
 *
 *
 * @param {string} title - 경고창에 표시될 제목
 * @param {string} message - 경고창에 표시될 메시지
 * @param {Object} buttons - 모달 하단의 버튼 텍스트
 *                           { submit: "확인 버튼 텍스트", cancel: "취소 버튼 텍스트" }
 * @returns {Promise<boolean>} - 사용자의 선택에 따라 true (확인) 또는 false (취소)를 반환하는 Promise
 */

import {
  createContext,
  useContext,
  useEffect,
  useState,
  ReactNode,
} from 'react';
import ModalBox from '@/components/layout/overlays/Modal';
import Button from '@/components/common/Button';
import Text from '@/components/common/Text';
import Flex from '@/components/layout/containers/Flex';

interface AlertButtons {
  submit?: string;
  cancel?: string;
}

interface AlertState {
  title: string;
  message: string;
  isOpen: boolean;
  buttons?: AlertButtons;
}

interface AlertContextType {
  Alert: (
    title: string,
    message?: string,
    buttons?: AlertButtons,
  ) => Promise<boolean>;
}

interface AlertProviderProps {
  children: ReactNode;
}

const AlertContext = createContext<AlertContextType | undefined>(undefined);

export const AlertProvider = ({ children }: AlertProviderProps) => {
  const [alertState, setAlertState] = useState<AlertState>({
    title: '',
    message: '',
    isOpen: false,
  });
  const [resolveCallback, setResolveCallback] = useState<
    ((value: boolean) => void) | null
  >(null);

  const DEFAULT_BUTTONS: AlertButtons = { submit: '확인' };
  const Alert = (
    title: string,
    message?: string,
    buttons: AlertButtons = DEFAULT_BUTTONS,
  ) => {
    setAlertState({ title, message, isOpen: true, buttons });

    return new Promise<boolean>((resolve) => {
      setResolveCallback(() => resolve);
    });
  };

  /**
   * 모달을 닫고 Promise를 true로 반환
   */
  const confirmAlert = () => {
    setAlertState((prev) => ({ ...prev, isOpen: false }));
    if (resolveCallback) {
      resolveCallback(true);
      setResolveCallback(null);
    }
  };

  /**
   * 모달을 닫고 Promise를 false로 반환
   */
  const cancelAlert = () => {
    setAlertState((prev) => ({ ...prev, isOpen: false }));
    if (resolveCallback) {
      resolveCallback(false);
      setResolveCallback(null);
    }
  };

  // 브라우저 뒤로가기 버튼 처리 (popstate 이벤트)
  useEffect(() => {
    const handlePopState = () => {
      if (alertState.isOpen) {
        cancelAlert(); // 알럿창 닫고 Promise를 false로 반환
      }
    };

    window.addEventListener('popstate', handlePopState);

    return () => {
      window.removeEventListener('popstate', handlePopState);
    };
  }, [alertState.isOpen]);

  return (
    <AlertContext.Provider value={{ Alert }}>
      {children}
      <ModalBox isOpen={alertState.isOpen} size='small' handleClose={cancelAlert} title="">
        {alertState.title && (
          <Text tag='h3' type='subTitle' style={{ textAlign: 'center' }}>
            {alertState.title}
          </Text>
        )}
        {alertState.message && (
          <Text tag='pre' style={{ textAlign: 'center', marginTop: '16px' }}>
            {alertState.message}
          </Text>
        )}
        <Flex gap='8px' justify='center' style={{ marginTop: '24px' }}>
          {alertState.buttons?.cancel && (
            <Button onClick={cancelAlert}>{alertState.buttons.cancel}</Button>
          )}
          <Button type='primary' onClick={confirmAlert}>
            {alertState.buttons?.submit}
          </Button>
        </Flex>
      </ModalBox>
    </AlertContext.Provider>
  );
};

export const useAlert = () => {
  const context = useContext(AlertContext);
  if (!context) {
    throw new Error('useAlert must be used within an AlertProvider');
  }
  return context;
};
