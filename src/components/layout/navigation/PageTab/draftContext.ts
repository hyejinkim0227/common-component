import { createContext, useContext } from 'react';

// 탭 Context 타입 정의
interface TabDraftContextType {
  tabId: string;
  tabPath: string;
  isActive: boolean;
  pageParams: { id?: string; type?: string; [key: string]: string | undefined };
  saveDraft: (draftData: any) => void;
  restoreDraft: () => any;
  clearDraft: () => void;
}

// 탭 드래프트 관리를 위한 Context
const TabDraftContext = createContext<TabDraftContextType | null>(null);

// 탭 드래프트 관련 함수를 제공하는 훅
export const useTabDraft = (): TabDraftContextType | null => {
  const context = useContext(TabDraftContext);
  // Context가 없으면 (TabDraftContext 외부) null 반환
  return context;
};
