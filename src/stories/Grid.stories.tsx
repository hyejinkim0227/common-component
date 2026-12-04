import Grid from '@/components/layout/containers/Grid';

// 정렬을 보여주기 위한 샘플 노드
const Node = ({ style, ...props }: { style?: React.CSSProperties; [key: string]: unknown }) => {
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
  title: 'layout/Grid',
  component: Grid,
  parameters: {
    docs: {
      description: {
        //컴포넌트 설명
        component: `<ul>
          <li>자식노드의 2차원 배치를 위한 레이아웃 컴포넌트</li>
          <li>행/열 갯수, 크기, 비율 지정</li>
          <li>style={object} 스타일 추가 가능 (margin, padding, border, background, ...)</li>
        </ul>        
       import Grid from "@/components/layout/Grid";`,
      },
    },
  },
  args: {
    //공통 속성 값
    children: [
      <Node key={0} />,
      <Node key={1} />,
      <Node key={2} />,
      <Node key={3} />,
      <Node key={4} />,
      <Node key={5} />,
      <Node key={6} />,
      <Node key={7} />,
      <Node key={8} />,
    ],
  },
  argTypes: {
    gap: {
      control: 'text',
      description: '자식 노드 간격 <br /> - px, em, rem, %, vw, vh',
      table: {
        type: { summary: 'string' },
        defaultValue: { summary: 'undefined' },
      },
    },
    columns: {
      control: 'object',
      description: '그리드 컬럼 갯수 및 너비',
      table: {
        type: { summary: 'Array <number | string>' },
        defaultValue: { summary: 'undefined' },
      },
    },
    rows: {
      control: 'object',
      description: '그리드 행 높이',
      table: {
        type: { summary: 'Array <number | string>' },
        defaultValue: { summary: 'undefined' },
      },
    },
  },
};

export const 기본값 = {
  args: {
    gap: '20px',
    columns: [1, '100px', 2],
    rows: [2, 1, '100px'],
  },
};
