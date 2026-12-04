/**
 * AddressInput 컴포넌트
 *
 * Kakao 우편번호 서비스를 사용한 주소 검색 컴포넌트
 * 기본주소(검색), 상세주소(직접입력)를 하나의 컴포넌트로 제공
 *
 * @param {string} baseAddress - 기본주소 값
 * @param {string} detailAddress - 상세주소 값
 * @param {string} zipCode - 우편번호 값
 * @param {function} onAddressChange - 주소 변경 콜백: (baseAddress, detailAddress, zipCode) => void
 * @param {string|boolean} error - 에러 메시지 또는 에러 상태
 * @param {boolean} disabled - 비활성화 여부
 * @param {string} size - 컴포넌트 크기
 */

import { useState, useEffect } from 'react';
import DaumPostcode from 'react-daum-postcode';
import styled from 'styled-components';

import Button from '@/components/common/Button';
import TypeInput from '@/components/common/TypeInput';
import ModalBox from '@/components/layout/overlays/Modal';
import { useAuthority } from '@/hooks/useAuthority';
import { AuthRule } from '@/types/auth';

interface AddressInputProps {
  baseAddress?: string;
  detailAddress?: string;
  zipCode?: string;
  onAddressChange?: (
    baseAddress: string,
    detailAddress: string,
    zipCode: string,
  ) => void;
  error?: string | boolean;
  disabled?: boolean;
  size?: 'small' | 'medium' | 'large';
  auth?: AuthRule;
  fallback?: React.ReactNode;
}

const AddressInput = ({
  baseAddress = '',
  detailAddress = '',
  zipCode = '',
  onAddressChange,
  error = false,
  disabled = false,
  size,
  auth,
  fallback = null,
}: AddressInputProps) => {
  const { can } = useAuthority(auth);

  const [isPostcodeOpen, setPostcodeOpen] = useState(false);
  const [currentBaseAddress, setCurrentBaseAddress] = useState(baseAddress);
  const [currentDetailAddress, setCurrentDetailAddress] =
    useState(detailAddress);

  const [currentZipCode, setCurrentZipCode] = useState(zipCode);

  // Props가 변경될 때 내부 state 동기화
  useEffect(() => {
    setCurrentBaseAddress(baseAddress);
    setCurrentDetailAddress(detailAddress);
    setCurrentZipCode(zipCode);
  }, [baseAddress, detailAddress, zipCode]);

  if (auth && !can) return fallback;

  // 주소 검색 모달 열기
  const handleOpenPostcode = () => {
    setPostcodeOpen(true);
  };

  // 주소 검색 모달 닫기
  const handleClosePostcode = () => {
    setPostcodeOpen(false);
  };

  // 주소 선택 완료 핸들러
  const handleComplete = (data: any) => {
    let fullAddress = data.address;
    let extraAddress = '';

    // 도로명 주소인 경우 추가 주소 조합
    if (data.addressType === 'R') {
      if (data.bname !== '') {
        extraAddress += data.bname;
      }
      if (data.buildingName !== '') {
        extraAddress +=
          extraAddress !== '' ? `, ${data.buildingName}` : data.buildingName;
      }
      fullAddress += extraAddress !== '' ? ` (${extraAddress})` : '';
    }

    const newZipCode = data.zonecode;
    const newBaseAddress = fullAddress;

    setCurrentZipCode(newZipCode);
    setCurrentBaseAddress(newBaseAddress);
    setPostcodeOpen(false);

    // 콜백 호출
    if (onAddressChange) {
      onAddressChange(newBaseAddress, currentDetailAddress, newZipCode);
    }
  };

  // 상세주소 변경 핸들러
  const handleDetailAddressChange = (value: string) => {
    setCurrentDetailAddress(value);

    // 콜백 호출
    if (onAddressChange) {
      onAddressChange(currentBaseAddress, value, currentZipCode);
    }
  };

  return (
    <AddressInputWrapper>
      {/* 우편번호 + 주소검색 버튼 */}

      {/* 기본주소 (검색으로만 입력 가능) */}
      <TypeInput
        placeholder='기본 주소를 입력해 주세요'
        value={currentBaseAddress}
        disabled={true}
        size={size || 'auto'}
        error={typeof error === 'boolean' ? error : false}
        onChange={() => {}} // disabled이지만 required prop
        onBlur={() => {}} // disabled이지만 required prop
        onKeyDownEnter={() => {}} // disabled이지만 required prop
        onClickEvent={() => {}} // disabled이지만 required prop
        after={
          <Button onClick={handleOpenPostcode} disabled={!!disabled}>
            주소검색
          </Button>
        }
      />

      {/* 상세주소 (직접 입력): 기본주소를 먼저 선택해야 입력 가능 */}
      <TypeInput
        placeholder='상세주소를 입력해 주세요'
        value={currentDetailAddress}
        onBlur={(value?: string) => handleDetailAddressChange(value || '')}
        disabled={!!disabled || !currentBaseAddress.trim()}
        size={size || 'auto'}
        maxLength={30}
        onChange={() => {}} // required prop
        onKeyDownEnter={() => {}} // required prop
        onClickEvent={() => {}} // required prop
      />

      {/* 주소 검색 모달 */}
      {isPostcodeOpen && (
        <ModalBox
          isOpen={isPostcodeOpen}
          title='주소 검색'
          handleClose={handleClosePostcode}
          size='medium'
        >
          <PostcodeWrapper>
            <DaumPostcode
              onComplete={handleComplete}
              autoClose={false}
              style={{ height: '500px' }}
            />
          </PostcodeWrapper>
        </ModalBox>
      )}
    </AddressInputWrapper>
  );
};

export default AddressInput;

const AddressInputWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  width: 100%;
`;

const PostcodeWrapper = styled.div`
  width: 100%;
  padding: 20px 0;
`;
