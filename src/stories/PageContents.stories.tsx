import PageContents from '@/components/layout/navigation/PageContents';
import Box from '@/components/layout/containers/Box';
import Button from '@/components/common/Button';

export default {
  title: 'layout/PageContents',
  component: PageContents,

  parameters: {
    docs: {
      description: {
        //컴포넌트 설명
        component: `<ul>
          <li>화면 컨텐츠 레이아웃</li><li>조회영역 및 비율 설정 가능</li>         
        </ul>        
       import PageContents from "@/components/layout/PageContents";`,
      },
    },
  },
  argTypes: {
    top: {
      control: false,
      description: '조회필드',
      table: {
        type: { summary: 'ReactNode' },
      },
    },
    ratio: {
      control: false,
      description: '컨텐츠 영역 비율',
      table: {
        type: { summary: 'ReactNode' },
      },
    },
  },
};

export const 기본값 = {
  render: () => (
    <PageContents top={<Box>조회영역</Box>} ratio={['200px', 1]}>
      <Box>1</Box>
      <Box
        title='메뉴 등록'
        buttons={
          <>
            <Button>버튼</Button>
          </>
        }
      >
        2
      </Box>
    </PageContents>
  ),
};
