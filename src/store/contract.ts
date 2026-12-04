import { api } from '@/api/axios.client';
import { customPersistOptions } from '@/store/zustand.persist';
import { Contract } from '@/types/common';
import { ContractState } from '@/types/store';
import { create } from 'zustand';
import { persist } from 'zustand/middleware';

/**
 * 계약 정보를 관리하는 Zustand 스토어
 * - 도급인(PRIME_CNTR)/관리자(ADMIN): 전체 계약 조회
 * - 수급인(SUB_CNTR): 자신이 속한 계약만 조회
 */
const useContractStore = create<ContractState>()(
  persist(
    (set, get) => ({
      /** 계약 목록 */
      contracts: [],

      /** 현재 선택된 계약 */
      selectedContract: null,

      /** 계약 목록 로드 여부 */
      isLoaded: false,

      /** 계약 목록 조회 */
      fetchContracts: async (applyRefreshToken = true, force = false) => {
        if (!force && get().isLoaded) return;

        try {
          const { data } = await api.get('/api/common/codes/contract', {
            applyRefreshToken,
            params: { myContract: true },
          });

          const contracts: Contract[] = data || [];
          const currentSelectedContractNo = get().selectedContract?.contractNo;
          const selectedContract =
            contracts.find(
              (contract) => contract.contractNo === currentSelectedContractNo,
            ) ??
            contracts[0] ??
            null;

          set({
            contracts,
            isLoaded: true,
            // 최신 계약 목록에 없는 이전 선택 계약은 자동 해제
            selectedContract,
          });
        } catch (error) {
          console.error('계약 목록 조회 실패:', error);
          set({ contracts: [], selectedContract: null, isLoaded: true });
        }
      },

      /** 선택된 계약 설정 */
      setSelectedContract: (contract: Contract | null) =>
        set({ selectedContract: contract }),

      /** 선택된 계약 조회 */
      getSelectedContract: () => get().selectedContract,

      /** 선택된 계약 번호 조회 */
      getSelectedContractNo: () => get().selectedContract?.contractNo ?? null,

      /** 계약 정보 초기화 */
      clearContracts: () =>
        set({ contracts: [], selectedContract: null, isLoaded: false }),
    }),
    {
      name: 'contract-storage',
      ...customPersistOptions({ serviceStorage: sessionStorage }),
    },
  ),
);

export { useContractStore };
