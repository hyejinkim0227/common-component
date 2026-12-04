import Box from '@/components/layout/containers/Box';
import Button from '@/components/common/Button';

export default {
  title: 'layout/Box',
  component: Box,

  parameters: {
    docs: {
      description: {
        //컴포넌트 설명
        component: `<ul>
          <li>영역 구분 컴포넌트</li><li>제목,버튼 옵션</li>         
        </ul>        
       import Box from "@/components/layout/Box";`,
      },
    },
  },
  args: {
    //공통 속성 값
    // eslint-disable-next-line react/jsx-key
    children: [<div style={{ width: '500px', height: '200px' }}></div>],
  },
  argTypes: {
    title: {
      control: 'text',
      description: '제목',
      table: {
        type: { summary: 'string' },
      },
    },
    buttons: {
      control: false,
      description: '버튼영역',
      table: {
        type: { summary: 'ReactNode' },
      },
    },
  },
};

export const 기본값 = {
  args: {
    title: undefined,
    buttons: undefined,
  },
};

export const 타이틀 = {
  args: {
    title: '제목',
    buttons: undefined,
  },
};

export const 버튼 = {
  args: {
    title: '제목',
    buttons: (
      <>
        <Button>버튼1</Button>
        <Button type='primary'>버튼2</Button>
      </>
    ),
  },
};
