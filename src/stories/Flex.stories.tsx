import Flex from '@/components/layout/containers/Flex';

// 정렬을 보여주기 위한 샘플 노드
const Node = ({ style, ...props }) => {
  return (
    <div
      style={{
        ...style,
        backgroundColor: 'grey',
        color: '#fff',
        borderRadius: 4,
      }}
      {...props}
    >
      node
    </div>
  );
};

export default {
  title: 'layout/Flex', //컴포넌트명(카테고리명)
  component: Flex,
  parameters: {
    docs: {
      description: {
        //컴포넌트 설명
        component: `<ul>
          <li>자식노드의 1차원 배치를 위한 레이아웃의 기본이 되는 컴포넌트</li>
          <li>정렬방향, 축 정렬, 크기, 간격, 비율, 줄바꿈 등</li>
          <li>style={object} 스타일 추가 가능 (margin, padding, border, background, ...)</li>
        </ul>        
       import Flex from "@/components/layout/Flex";`,
      },
    },
  },
  args: {
    //공통 속성 값
    children: [
      <Node key={0} style={{ padding: '10px' }} />,
      <Node key={1} style={{ padding: '20px' }} />,
      <Node key={2} style={{ padding: '30px' }} />,
    ],
  },
  argTypes: {
    //각 속성에 대한 명세
    column: {
      control: 'boolean',
      description: '세로 축으로 변경', //설명
      table: {
        //설명에 타입 명시
        type: { summary: 'boolean' },
      },
    },
    justify: {
      control: 'radio',
      options: [
        '속성없음',
        'flex-end',
        'center',
        'space-between',
        'space-around',
      ],
      description: '수평 정렬 <br /> - 시작, 끝, 중앙, 나눔 ', //설명
      table: {
        //설명에 타입 명시
        type: { summary: 'flex-end|center|space-between|space-around' },
        defaultValue: { summary: 'undefined' },
      },
    },
    align: {
      control: 'radio',
      options: ['속성없음', 'flex-start', 'flex-end', 'stretch'],
      description: '수직 정렬 <br /> - 시작, 끝, 중앙, 늘림', //설명
      table: {
        type: { summary: 'flex-start|flex-end|stretch' },
        defaultValue: { summary: 'undefined' },
      },
    },
    gap: {
      control: 'text',
      description: '자식 노드 간격 <br /> - px, em, rem, %, vw, vh',
      table: {
        type: { summary: 'string' },
        defaultValue: { summary: 'undefined' },
      },
    },
    ratio: {
      control: false,
      description: "자식 노드 비율 <br />- 비율 : number <br />- 고정 : 'px'",
      table: {
        type: { summary: 'Array <number | string>' },
        defaultValue: { summary: 'undefined' },
      },
    },
    lineBreak: {
      control: false,
      description: '행 2줄 이상', //설명
      table: {
        //설명에 타입 명시
        type: { summary: 'boolean' },
      },
    },
  },
};

export const 기본값 = {
  args: {
    column: false,
    justify: undefined,
    align: undefined,
    gap: undefined,
    ratio: undefined,
    lineBreak: false,
  },
};

export const 수직정렬 = {
  args: {
    ...기본값.args,
    column: true,
  },
};

export const 중앙정렬 = {
  args: {
    ...기본값.args,
    justify: 'center',
  },
};

export const 나눔정렬 = {
  args: {
    ...기본값.args,
    justify: 'space-between',
  },
};

export const 최대_크기에_맞춰_늘림 = {
  args: {
    ...기본값.args,
    align: 'stretch',
    justify: 'space-between',
  },
};

export const 간격_및_비율_설정 = {
  args: {
    ...기본값.args,
    gap: '30px',
    ratio: [1, 'none', 2],
  },
};

export const 행_2줄_이상 = {
  args: {
    ...기본값.args,
    gap: '15px 30px',
    ratio: [1, 2, '100%'],
    lineBreak: true,
  },
};
