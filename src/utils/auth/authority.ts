import { AuthRule } from '@/types/auth';

const resolveCondition = (condition: boolean | (() => boolean)) =>
  typeof condition === 'function' ? condition() : condition;

/**
 * auth 규칙 내 논리 조건(condition/all/any/not)을 검사합니다.
 * @param {AuthRule | undefined} rule - 검사할 auth 규칙
 * @returns {boolean} 조건을 통과하면 true
 */
export const checkAuthConditions = (rule?: AuthRule): boolean => {
  if (!rule) return true;

  if (rule.condition !== undefined && !resolveCondition(rule.condition)) {
    return false;
  }

  if (rule.allConditions?.some((condition) => !resolveCondition(condition))) {
    return false;
  }

  if (rule.anyConditions?.length && !rule.anyConditions.some((condition) => resolveCondition(condition))) {
    return false;
  }

  if (rule.notConditions?.some((condition) => resolveCondition(condition))) {
    return false;
  }

  return true;
};

/**
 * 권한 규칙을 만족하는지 검사합니다.
 * - anyOf: 하나라도 포함하면 통과
 * - allOf: 모두 포함해야 통과
 * - not: 포함되면 거부
 * @param {AuthRule | undefined} rule - 검사할 권한 규칙. 없으면 항상 통과
 * @param {(key: string) => boolean} hasPermission - 권한 보유 여부를 반환하는 함수
 * @returns {boolean} 규칙을 통과하면 true
 *
 * 사용 예시:
 * const canWrite = checkAuthority({ anyOf: ['ROLE_ADMIN', 'BTN_WRITE'] }, hasPermission);
 */
export const checkAuthority = (
  rule: AuthRule | undefined,
  hasPermission: (key: string) => boolean,
): boolean => {
  if (!rule) return true;

  const has = (key: string) => hasPermission(key);

  if (rule.not?.some(has)) return false;
  if (rule.allOf?.some((key) => !has(key))) return false;
  if (rule.anyOf?.length && !rule.anyOf.some(has)) return false;

  return true;
};
