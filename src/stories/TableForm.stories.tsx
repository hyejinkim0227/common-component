import TableForm, { Td } from '@/components/common/TableForm';
import CustomSelect from '@/components/common/CustomSelect';
import TypeInput from '@/components/common/TypeInput';
import { RadioGroup, Radio } from '@/components/common/Radio';

export default {
  id: 'common-tableform',
  title: 'common/입력·선택/TableForm',
  component: TableForm,
  parameters: {
    docs: {
      description: {
        component: `
- 테이블 형식의 폼을 구성할 때 사용하는 공통 컴포넌트입니다.

\`\`\`
import TableForm, { Td } from '@/components/common/TableForm';
\`\`\`
        `,
      },
    },
  },
  argTypes: {
    top: {
      control: 'text',
      description: '상단 왼쪽 텍스트 또는 요소',
    },
    bottom: {
      control: 'text',
      description: '하단 텍스트 또는 요소',
    },
    buttons: {
      control: 'text',
      description: '상단 우측 버튼 요소',
    },
    type: {
      control: {
        type: 'select',
        options: ['create', 'view', 'edit'],
      },
      description: '폼 타입에 따른 스타일 처리 (view: 필수표시 제거)',
    },
  },
};

// 기본 스토리
export const 기본값 = () => (
  <TableForm>
    <table>
      <colgroup>
        <col width={'168px'} />
        <col width={'auto'} />
      </colgroup>
      <tbody>
        <tr>
          <th className='rqd'>시용자명</th>
          <Td>
            <TypeInput placeholder='이름을 입력해 주세요' />
          </Td>
        </tr>
        <tr>
          <th className='rqd'>사용자 ID</th>
          <Td>
            <TypeInput
              placeholder='사용자 ID를 입력해 주세요'
              bottom='사용자 ID는 5~20자의 이하의 영문 소문자, 숫자로 입력해 주세요'
            />
          </Td>
        </tr>
        <tr>
          <th className='rqd'>휴대푠 번호</th>
          <Td>
            <TypeInput placeholder='휴대폰 번호를 입력해 주세요' type='phone' />
          </Td>
        </tr>
        <tr>
          <th className='rqd'>이메일 주소</th>
          <Td>
            <TypeInput placeholder='이메일 주소를 입력해 주세요' />
          </Td>
        </tr>
        <tr>
          <th className='rqd'>사용 권한</th>
          <Td>
            <CustomSelect placeholder='선택하세요' />
          </Td>
        </tr>
        <tr>
          <th className='rqd'>사용여부</th>
          <Td>
            <RadioGroup>
              <Radio value='Y' name='group1' checked>
                Y
              </Radio>
              <Radio value='N' name='group1'>
                N
              </Radio>
            </RadioGroup>
          </Td>
        </tr>
      </tbody>
    </table>
  </TableForm>
);
