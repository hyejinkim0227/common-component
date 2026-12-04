import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import styled from 'styled-components';

import CustomSelect from '@/components/common/CustomSelect';
import FormField from '@/components/common/FormField';
import Textarea from '@/components/common/Textarea';
import TypeInput from '@/components/common/TypeInput';

const meta = {
  id: 'common-formfield',
  title: 'common/입력·선택/FormField', component: FormField } satisfies Meta<
  typeof FormField
>;
export default meta;

export const TextField: StoryObj<typeof meta> = {
  args: {
    label: '사업장명',
    required: true,
    helpText: '사업장의 공식 명칭을 입력하세요.',
    children: (props) => <TypeInput {...props} placeholder='예: 서울 사업장' />,
  },
};

export const WithError: StoryObj<typeof meta> = {
  args: {
    label: '사업장명',
    required: true,
    errorMessage: '사업장명을 입력해 주세요.',
    children: (props) => <TypeInput {...props} error={props['aria-invalid']} />,
  },
};

const categoryOptions = [
  { value: 'inspection', label: '점검' },
  { value: 'training', label: '교육' },
];

function FieldExamples() {
  const [category, setCategory] = useState<
    string | number | (string | number)[]
  >('');
  const [memo, setMemo] = useState('');
  return (
    <Fields>
      <FormField
        label='작업 구분'
        labelAs='span'
        required
        helpText='작업에 해당하는 유형을 선택하세요.'
      >
        {(props) => (
          <CustomSelect
            {...props}
            placeholder='작업 구분 선택'
            selectedValue={category}
            onChange={setCategory}
            options={categoryOptions}
          />
        )}
      </FormField>
      <FormField label='비고' helpText='최대 100자까지 입력할 수 있습니다.'>
        {(props) => (
          <Textarea
            {...props}
            rows={3}
            maxLength={100}
            value={memo}
            onChange={(value?: string) => setMemo(value ?? '')}
          />
        )}
      </FormField>
    </Fields>
  );
}

const Fields = styled.div`
  display: grid;
  gap: 16px;
  max-width: 480px;
`;

export const SelectAndTextarea: StoryObj = { render: () => <FieldExamples /> };
