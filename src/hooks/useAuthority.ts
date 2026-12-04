import { useAuthoritiesStore } from '@/store/authority';
import { useContractStore } from '@/store/contract';
import { useLoginUserStore } from '@/store/loginUser';
import { AuthRule } from '@/types/auth';
import { checkAuthority, checkAuthConditions } from '@/utils/auth/authority';
import { useMemo } from 'react';

/**
 * 권한 규칙에 대한 사용 가능 여부를 반환합니다.
 * - 마스터 사용자는 모든 권한을 자동으로 허용합니다.
 * - 마스터가 아닌 경우 권한 규칙에 따라 검사합니다.
 * @param {AuthRule | undefined} rule - 검사할 권한 규칙. 없으면 항상 허용
 * @returns {{ can: boolean; cannot: boolean }} can: 통과 여부, cannot: 부정값
 */
export const useAuthority = (rule?: AuthRule) => {
  const hasPermission = useAuthoritiesStore((state) => state.hasPermission);
  const isMaster = useLoginUserStore((state) => state.isMaster);
  const contracts = useContractStore((state) => state.contracts);
  const getSelectedContractNo = useContractStore(
    (state) => state.getSelectedContractNo,
  );

  return useMemo(() => {
    // 조건식은 마스터 여부와 무관하게 항상 우선 적용
    if (!checkAuthConditions(rule)) {
      return { can: false, cannot: true };
    }

    // 마스터 사용자는 모든 권한 허용
    if (isMaster()) {
      return { can: true, cannot: false };
    }

    // 계약 권한 체크 (마스터가 아닌 경우만)
    const contractNo = rule?.contractNo;
    if (contractNo !== undefined && contractNo !== null) {
      const normalized = String(contractNo);
      const hasContractAccess =
        contracts.length > 0
          ? contracts.some((contract) => String(contract.contractNo) === normalized)
          : (() => {
              const selected = getSelectedContractNo();
              return selected ? String(selected) === normalized : false;
            })();

      if (!hasContractAccess) {
        return { can: false, cannot: true };
      }
    }

    const can = checkAuthority(rule, hasPermission);
    return { can, cannot: !can };
  }, [hasPermission, rule, isMaster, contracts, getSelectedContractNo]);
};
