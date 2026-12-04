import React from 'react';
import { Route, Navigate } from 'react-router';

// pathPrefix: '/sitesafetyinspection' 등
// menu: 해당 메뉴 객체
// getComponentByPath: path => 컴포넌트 반환 함수
export function renderDynamicRoutes(
  menu: any,
  pathPrefix: string,
  getComponentByPath: (path: string) => React.ReactNode,
): React.ReactNode[] | null {
  if (!menu?.children) return null;
  return menu.children.map((child) => {
    const subPath = child.path.replace(`${pathPrefix}/`, '');
    return (
      <Route
        key={child.path}
        path={subPath + '/*'}
        element={getComponentByPath(child.path)}
      />
    );
  });
}

export function getFirstChildPath(menu: any, pathPrefix: string): string {
  if (!menu?.children || menu.children.length === 0) return '';
  return menu.children[0].path.replace(`${pathPrefix}/`, '');
}

interface MenuNode {
  /** 그룹 메뉴는 경로가 없을 수 있습니다. */
  path?: string;
  children?: MenuNode[] | null;
}

/**
 * 메뉴 노드에서 첫 번째 실제 페이지(leaf)의 path를 재귀적으로 찾는다.
 * 자식이 없으면 자기 자신이 leaf이므로 자신의 path 반환.
 * 자식이 있으면 첫 번째 자식으로 재귀 탐색.
 * (그룹/카테고리 메뉴는 실제 라우트가 없으므로, 이동 대상은 항상 leaf 페이지여야 한다)
 */
export function findFirstLeafPath(menu: MenuNode): string {
  if (!menu?.children || menu.children.length === 0) {
    return menu.path ?? '';
  }
  return findFirstLeafPath(menu.children[0]);
}
