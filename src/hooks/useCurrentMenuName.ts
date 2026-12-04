import { useInRouterContext, useLocation } from 'react-router-dom';

import {
  findMenuWithAncestors,
  MenuItem,
} from '@/components/layout/layouts/LeftMenuLayout/hooks/useBreadcrumb';
import { useMenuStore } from '@/store/menu';

/**
 * 현재 경로에 해당하는 메뉴명을 중앙화된 메뉴 트리(useMenuStore)에서 찾아 반환.
 * 브레드크럼/탭 타이틀과 동일한 메뉴명을 사용하므로,
 * 테이블 caption 등 접근성용 기본 텍스트로 활용 가능.
 *
 * TableList처럼 여러 곳(스토리북 등 Router 컨텍스트가 없는 환경 포함)에서
 * 쓰이는 컴포넌트가 이 훅을 호출하므로, Router 밖에서도 안전하게 동작해야 함.
 * Router 존재 여부는 컴포넌트 생명주기 동안 바뀌지 않으므로 조건부 훅 호출이 안전함.
 */
export const useCurrentMenuName = () => {
  const inRouterContext = useInRouterContext();
  const { menu } = useMenuStore();
  // eslint-disable-next-line react-hooks/rules-of-hooks
  const location = inRouterContext ? useLocation() : null;

  if (!location?.pathname) return '';

  // types/common.ts의 MenuItem은 path를 optional로 선언하지만
  // 실제 변환 로직(store/menu.ts)은 항상 path를 채워서 내려줌
  const found = findMenuWithAncestors(
    menu as unknown as MenuItem[],
    location.pathname,
  );
  return found?.[found.length - 1]?.name || '';
};
