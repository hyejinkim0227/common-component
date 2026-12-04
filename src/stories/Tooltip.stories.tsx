import Tooltip from '@/components/common/Tooltip';
import Text from '@/components/common/Text';
import Flex from '@/components/layout/containers/Flex';
import TableForm, { Td } from '@/components/common/TableForm';
import TypeInput from '@/components/common/TypeInput';

export default {
  id: 'common-tooltip',
  title: 'common/팝업·알림/Tooltip',
  component: Tooltip,
  decorators: [
    (Story) => (
      <div
        style={{
          transform: 'none',
        }}
      >
        <Story />
      </div>
    ),
  ],
  parameters: {
    docs: {
      description: {
        component: `
- 마우스 호버 또는 포커스 시 추가 정보를 표시하는 툴팁 컴포넌트입니다.
- 위치 조정, 텍스트 길이 제한을 지원합니다.

\`\`\`
import Tooltip from '@/components/common/Tooltip';
\`\`\`

### 기본 사용법
\`\`\`jsx
// 기본 사용법
<Tooltip content="도움말 텍스트입니다." />

// 위치 설정
<Tooltip 
  content="상세 설명입니다."
  position="top"
/>
\`\`\`


`,
      },
    },
  },
  argTypes: {
    content: {
      control: 'text',
      description: '툴팁에 표시할 텍스트 내용 (최대 150자)',
      table: {
        type: { summary: 'string' },
        defaultValue: { summary: undefined },
      },
    },
    position: {
      control: { type: 'select' },
      options: ['top', 'bottom', 'left', 'right'],
      description: '툴팁 표시 위치 (공간이 부족하면 반대쪽에 표시)',
      defaultValue: 'bottom',
      table: {
        type: { summary: `'top' | 'bottom' | 'left' | 'right'` },
        defaultValue: { summary: 'bottom' },
      },
    },

    maxWidth: {
      control: 'text',
      description: '툴팁 최대 너비',
      defaultValue: '380px',
      table: {
        type: { summary: 'string' },
        defaultValue: { summary: '380px' },
      },
    },
    maxLength: {
      control: 'number',
      description: '툴팁 텍스트 최대 글자 수 (초과 시 "..." 자동 추가)',
      defaultValue: 150,
      table: {
        type: { summary: 'number' },
        defaultValue: { summary: '150' },
      },
    },
  },
};

const Template = (args) => <Tooltip {...args} />;

export const Default = Template.bind({});
Default.args = {
  content: '기본 툴팁입니다. 마우스를 올려보세요!',
};
Default.parameters = {
  docs: {
    description: {
      story: '기본 아이콘과 함께 표시되는 기본 툴팁입니다.',
    },
  },
};

export const Positions = () => (
  <div
    style={{
      display: 'grid',
      gridTemplateColumns: 'repeat(2, max-content)',
      gap: '160px 360px',
      padding: '120px 380px',
    }}
  >
    {(
      [
        ['top', '상단'],
        ['bottom', '하단'],
        ['left', '왼쪽'],
        ['right', '오른쪽'],
      ] as const
    ).map(([position, label]) => (
      <Flex key={position} gap='8px' inline={false} width='auto'>
        <Text>{label} 툴팁</Text>
        <Tooltip
          content={`${label}에 표시되는 툴팁입니다.`}
          position={position}
        />
      </Flex>
    ))}
  </div>
);
Positions.parameters = {
  docs: {
    description: {
      story:
        'top, bottom, left, right 위치를 지원합니다. 지정한 방향에 공간이 부족하면 반대쪽에 표시하고, 화면 끝에서는 화살표가 트리거를 가리키도록 위치를 맞춥니다.',
    },
  },
};

export const TextLengthLimit = () => (
  <Flex gap='30px' inline={false} width='auto'>
    <div>
      <Text style={{ marginBottom: '20px', display: 'block' }}>
        커스텀 설정 (maxLength=300)
      </Text>
      <Tooltip
        maxLength={300}
        content='이것은 매우 긴 도움말 텍스트입니다. 사용자에게 상세한 정보를 제공하기 위해 작성된 긴 설명문입니다. 기본적으로 150자까지 표시되며 그 이후는 자동으로 잘립니다. 이 텍스트는 150자를 넘어가도록 작성되었습니다. 이것은 매우 긴 도움말 텍스트입니다. 사용자에게 상세한 정보를 제공하기 위해 작성된 긴 설명문입니다. 기본적으로 150자까지 표시되며 그 이후는 자동으로 잘립니다. 이 텍스트는 150자를 넘어가도록 작성되었습니다.'
      />
    </div>
    <div>
      <Text style={{ marginBottom: '20px', display: 'block' }}>
        기본 설정 (150자 제한)
      </Text>
      <Tooltip content='이것은 매우 긴 도움말 텍스트입니다. 사용자에게 상세한 정보를 제공하기 위해 작성된 긴 설명문입니다. 기본적으로 150자까지 표시되며 그 이후는 자동으로 잘립니다. 이 텍스트는 150자를 넘어가도록 작성되었습니다. 이것은 매우 긴 도움말 텍스트입니다. 사용자에게 상세한 정보를 제공하기 위해 작성된 긴 설명문입니다. 기본적으로 150자까지 표시되며 그 이후는 자동으로 잘립니다. 이 텍스트는 150자를 넘어가도록 작성되었습니다.' />
    </div>
    <div>
      <Text style={{ marginBottom: '20px', display: 'block' }}>
        짧은 텍스트
      </Text>
      <Tooltip content='짧은 도움말입니다.' />
    </div>
  </Flex>
);
TextLengthLimit.parameters = {
  docs: {
    description: {
      story: `툴팁 텍스트의 최대 길이를 제한할 수 있습니다.

**maxLength 작동 방식:**
- **기본값**: 150자까지 표시, 초과 시 "..." 추가
- **커스텀 설정**: \`maxLength={300}\`으로 300자까지 확장 가능
- **짧은 텍스트**: 제한보다 짧으면 그대로 표시
`,
    },
  },
};

export const Widths = () => (
  <Flex gap='30px' inline={false} width='auto'>
    <div>
      <Text style={{ marginBottom: '20px', display: 'block' }}>
        큰 너비 (500px)
      </Text>
      <Tooltip
        content='큰 너비로 설정된 툴팁입니다. 최대 500px까지 확장되어 더 많은 내용을 한 줄에 표시할 수 있습니다.'
        maxWidth='500px'
      />
    </div>
    <div>
      <Text style={{ marginBottom: '20px', display: 'block' }}>
        기본 너비 (380px)
      </Text>
      <Tooltip content='기본 너비로 설정된 툴팁입니다. 최대 380px까지 확장됩니다.' />
    </div>
    <div>
      <Text style={{ marginBottom: '20px', display: 'block' }}>
        작은 너비 (200px)
      </Text>
      <Tooltip
        content='작은 너비로 제한된 툴팁입니다. 최대 200px까지만 확장됩니다.'
        maxWidth='200px'
      />
    </div>
  </Flex>
);
Widths.parameters = {
  docs: {
    description: {
      story: 'maxWidth prop으로 툴팁의 최대 너비를 조정할 수 있습니다.',
    },
  },
};

export const UsageExample = () => (
  <Flex gap='30px' column inline={false} width='auto'>
    {/* 폼에서의 사용 예시 */}
    <div>
      <TableForm
        top={<Text weight='bold'>사용자 등록 폼</Text>}
        bottom={null}
        buttons={null}
      >
        <table>
          <colgroup>
            <col width='140px' />
            <col width='auto' />
          </colgroup>
          <tbody>
            <tr>
              <th>
                <Flex inline={false} width='auto'>
                  사용자명
                  <Tooltip
                    content='사용자명은 4-20자의 영문, 숫자로 구성되어야 합니다.'
                    position='top'
                  />
                </Flex>
              </th>
              <Td colSpan={1} rowSpan={1}>
                <TypeInput placeholder='사용자명을 입력하세요' maxLength={20} />
              </Td>
            </tr>
            <tr>
              <th>
                <Flex inline={false} width='auto'>
                  비밀번호
                  <Tooltip content='비밀번호는 최소 8자 이상이며, 대소문자, 숫자, 특수문자를 포함해야 합니다.' />
                </Flex>
              </th>
              <Td colSpan={1} rowSpan={1}>
                <TypeInput
                  type='password'
                  placeholder='비밀번호를 입력하세요'
                  maxLength={15}
                />
              </Td>
            </tr>
            <tr>
              <th>
                <Flex inline={false} width='auto'>
                  이메일
                  <Tooltip content='유효한 이메일 주소를 입력해주세요. 계정 복구 시 사용됩니다.' />
                </Flex>
              </th>
              <Td colSpan={1} rowSpan={1}>
                <TypeInput type='email' placeholder='email@example.com' />
              </Td>
            </tr>
          </tbody>
        </table>
      </TableForm>
    </div>

    {/* 테이블에서의 사용 예시 */}
    <div>
      <TableForm
        type='view'
        top={<Text weight='bold'>사용자 목록 테이블</Text>}
        bottom={null}
        buttons={null}
      >
        <table>
          <colgroup>
            <col width='30%' />
            <col width='30%' />
            <col width='40%' />
          </colgroup>
          <thead>
            <tr>
              <th>
                <Flex justify='center' inline={false} width='auto'>
                  이름
                  <Tooltip content='사용자의 실명을 표시합니다.' />
                </Flex>
              </th>
              <th>
                <Flex justify='center' inline={false} width='auto'>
                  상태
                  <Tooltip
                    content='현재 사용자의 활성화 상태를 나타냅니다. 활성/비활성/대기 중 하나의 상태를 가집니다.'
                    maxWidth='200px'
                  />
                </Flex>
              </th>
              <th>
                <Flex justify='center' inline={false} width='auto'>
                  마지막 접속
                  <Tooltip content='사용자가 마지막으로 로그인한 시간입니다.' />
                </Flex>
              </th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <Td colSpan={1} rowSpan={1}>
                김철수
              </Td>
              <Td colSpan={1} rowSpan={1}>
                활성
              </Td>
              <Td colSpan={1} rowSpan={1}>
                2024-01-15 14:30
              </Td>
            </tr>
            <tr>
              <Td colSpan={1} rowSpan={1}>
                이영희
              </Td>
              <Td colSpan={1} rowSpan={1}>
                비활성
              </Td>
              <Td colSpan={1} rowSpan={1}>
                2024-01-10 09:15
              </Td>
            </tr>
            <tr>
              <Td colSpan={1} rowSpan={1}>
                박민수
              </Td>
              <Td colSpan={1} rowSpan={1}>
                활성
              </Td>
              <Td colSpan={1} rowSpan={1}>
                2024-01-16 11:20
              </Td>
            </tr>
          </tbody>
        </table>
      </TableForm>
    </div>
  </Flex>
);
UsageExample.parameters = {
  docs: {
    description: {
      story: '폼 입력 필드와 테이블 헤더에서 툴팁을 활용 예시 입니다.',
    },
  },
};
