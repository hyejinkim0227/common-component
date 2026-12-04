import type { Meta, StoryObj } from '@storybook/react';
import AddressInput from '../components/common/AddressInput/index';
import { useState } from 'react';

/**
 * AddressInput은 Kakao 우편번호 서비스를 사용한 주소 검색 컴포넌트입니다.
 *
 * ## 주요 기능
 * - 우편번호 검색 (Kakao 우편번호 서비스)
 * - 기본주소 자동 입력 (검색으로만 입력 가능)
 * - 상세주소 직접 입력
 *
 * ## 사용 예시
 * ```tsx
 * <AddressInput
 *   baseAddress={baseAddress}
 *   detailAddress={detailAddress}
 *   zipCode={zipCode}
 *   onAddressChange={(base, detail, zip) => {
 *     setBaseAddress(base);
 *     setDetailAddress(detail);
 *     setZipCode(zip);
 *   }}
 * />
 * ```
 */
const meta = {
  id: 'common-addressinput',
  title: 'common/입력·선택/AddressInput',
  component: AddressInput,
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component:
          'TypeInput을 활용한 주소 검색 컴포넌트입니다. Kakao 우편번호 서비스를 통해 주소를 검색하고, 상세주소를 직접 입력할 수 있습니다.',
      },
    },
  },
  tags: ['autodocs'],
  argTypes: {
    baseAddress: {
      control: 'text',
      description: '기본주소 (검색으로 자동 입력됨)',
      table: {
        type: { summary: 'string' },
        defaultValue: { summary: '' },
      },
    },
    detailAddress: {
      control: 'text',
      description: '상세주소 (사용자가 직접 입력)',
      table: {
        type: { summary: 'string' },
        defaultValue: { summary: '' },
      },
    },
    zipCode: {
      control: 'text',
      description: '우편번호 (검색으로 자동 입력됨)',
      table: {
        type: { summary: 'string' },
        defaultValue: { summary: '' },
      },
    },
    onAddressChange: {
      action: 'address changed',
      description: '주소 변경 시 호출되는 콜백 함수',
      table: {
        type: {
          summary:
            '(baseAddress: string, detailAddress: string, zipCode: string) => void',
        },
      },
    },
    error: {
      control: 'text',
      description: '에러 메시지 또는 에러 상태',
      table: {
        type: { summary: 'string | boolean' },
        defaultValue: { summary: 'false' },
      },
    },
    disabled: {
      control: 'boolean',
      description: '비활성화 여부',
      table: {
        type: { summary: 'boolean' },
        defaultValue: { summary: 'false' },
      },
    },
    size: {
      control: 'select',
      options: ['small', 'medium', 'large'],
      description: '컴포넌트 크기',
      table: {
        type: { summary: 'string' },
        defaultValue: { summary: 'medium' },
      },
    },
  },
} satisfies Meta<typeof AddressInput>;

export default meta;
type Story = StoryObj<typeof meta>;

/**
 * 기본 AddressInput 예시입니다.
 * "주소검색" 버튼을 클릭하여 Kakao 우편번호 서비스를 사용할 수 있습니다.
 */
export const Default: Story = {
  args: {
    baseAddress: '',
    detailAddress: '',
    zipCode: '',
  },
  render: (args) => {
    const [baseAddress, setBaseAddress] = useState(args.baseAddress || '');
    const [detailAddress, setDetailAddress] = useState(
      args.detailAddress || '',
    );
    const [zipCode, setZipCode] = useState(args.zipCode || '');

    return (
      <div style={{ width: '100%', maxWidth: 600 }}>
        <AddressInput
          {...args}
          baseAddress={baseAddress}
          detailAddress={detailAddress}
          zipCode={zipCode}
          onAddressChange={(base, detail, zip) => {
            setBaseAddress(base);
            setDetailAddress(detail);
            setZipCode(zip);
            args.onAddressChange?.(base, detail, zip);
          }}
        />
      </div>
    );
  },
};

/**
 * 이미 입력된 주소가 있는 경우입니다.
 */
export const WithAddress: Story = {
  args: {
    baseAddress: '서울특별시 강남구 테헤란로 152',
    detailAddress: '강남파이낸스센터 27층',
    zipCode: '06236',
  },
  render: (args) => {
    const [baseAddress, setBaseAddress] = useState(args.baseAddress || '');
    const [detailAddress, setDetailAddress] = useState(
      args.detailAddress || '',
    );
    const [zipCode, setZipCode] = useState(args.zipCode || '');

    return (
      <div style={{ width: '100%', maxWidth: 600 }}>
        <AddressInput
          {...args}
          baseAddress={baseAddress}
          detailAddress={detailAddress}
          zipCode={zipCode}
          onAddressChange={(base, detail, zip) => {
            setBaseAddress(base);
            setDetailAddress(detail);
            setZipCode(zip);
            args.onAddressChange?.(base, detail, zip);
          }}
        />
      </div>
    );
  },
};

/**
 * 에러 상태의 AddressInput입니다.
 */
export const WithError: Story = {
  args: {
    baseAddress: '',
    detailAddress: '',
    zipCode: '',
    error: '주소를 입력해 주세요',
  },
  render: (args) => {
    const [baseAddress, setBaseAddress] = useState(args.baseAddress || '');
    const [detailAddress, setDetailAddress] = useState(
      args.detailAddress || '',
    );
    const [zipCode, setZipCode] = useState(args.zipCode || '');

    return (
      <div style={{ width: '100%', maxWidth: 600 }}>
        <AddressInput
          {...args}
          baseAddress={baseAddress}
          detailAddress={detailAddress}
          zipCode={zipCode}
          onAddressChange={(base, detail, zip) => {
            setBaseAddress(base);
            setDetailAddress(detail);
            setZipCode(zip);
            args.onAddressChange?.(base, detail, zip);
          }}
        />
      </div>
    );
  },
};

/**
 * 비활성화된 AddressInput입니다.
 */
export const Disabled: Story = {
  args: {
    baseAddress: '서울특별시 강남구 테헤란로 152',
    detailAddress: '강남파이낸스센터 27층',
    zipCode: '06236',
    disabled: true,
  },
  render: (args) => {
    const [baseAddress, setBaseAddress] = useState(args.baseAddress || '');
    const [detailAddress, setDetailAddress] = useState(
      args.detailAddress || '',
    );
    const [zipCode, setZipCode] = useState(args.zipCode || '');

    return (
      <div style={{ width: '100%', maxWidth: 600 }}>
        <AddressInput
          {...args}
          baseAddress={baseAddress}
          detailAddress={detailAddress}
          zipCode={zipCode}
          onAddressChange={(base, detail, zip) => {
            setBaseAddress(base);
            setDetailAddress(detail);
            setZipCode(zip);
            args.onAddressChange?.(base, detail, zip);
          }}
        />
      </div>
    );
  },
};

/**
 * Small 크기의 AddressInput입니다.
 */
export const Small: Story = {
  args: {
    baseAddress: '',
    detailAddress: '',
    zipCode: '',
    size: 'small',
  },
  render: (args) => {
    const [baseAddress, setBaseAddress] = useState(args.baseAddress || '');
    const [detailAddress, setDetailAddress] = useState(
      args.detailAddress || '',
    );
    const [zipCode, setZipCode] = useState(args.zipCode || '');

    return (
      <div style={{ width: '100%', maxWidth: 600 }}>
        <AddressInput
          {...args}
          baseAddress={baseAddress}
          detailAddress={detailAddress}
          zipCode={zipCode}
          onAddressChange={(base, detail, zip) => {
            setBaseAddress(base);
            setDetailAddress(detail);
            setZipCode(zip);
            args.onAddressChange?.(base, detail, zip);
          }}
        />
      </div>
    );
  },
};
