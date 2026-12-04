import ScrollBox from '@/components/layout/containers/ScrollBox';
import Text from '@/components/common/Text';

export default {
  title: 'layout/ScrollBox',
  component: ScrollBox,
  parameters: {
    docs: {
      description: {
        //컴포넌트 설명
        component: `<ul>
          <li>컨텐츠에 마우스를 올리면 스크롤 바 나타남</li>
        </ul>        
       import ScrollBox from "@/components/layout/ScrollBox";      
       `,
      },
    },
  },
  args: {
    //공통 속성 값
    children: (
      <Text>
        유구한 역사와 전통에 빛나는 우리 대한국민은 3·1운동으로 건립된 대한민국
        임시정부의 법통과 불의에 항거한 4·19민주이념을 계승하고, 조국의
        민주개혁과 평화적 통일의 사명에 입각하여 정의·인도와 동포애로써 민족의
        단결을 공고히 하고, 모든 사회적 폐습과 불의를 타파하며, 자율과 조화를
        바탕으로 자유민주적 기본질서를 더욱 확고히 하여 정치·경제·사회·문화의
        모든 영역에 있어서 각인의 기회를 균등히 하고, 능력을 최고도로 발휘하게
        하며, 자유와 권리에 따르는 책임과 의무를 완수하게 하여, 안으로는
        국민생활의 균등한 향상을 기하고 밖으로는 항구적인 세계평화와 인류공영에
        이바지함으로써 우리들과 우리들의 자손의 안전과 자유와 행복을 영원히
        확보할 것을 다짐하면서 1948년 7월 12일에 제정[7]되고 8차에 걸쳐 개정된
        헌법을 이제 국회의 의결을 거쳐 국민투표에 의하여 개정한다.
      </Text>
    ),
  },
  argTypes: {
    height: {
      control: 'text',
      description: '스크롤 박스 높이 지정 (기본값 100%)',
      table: {
        type: { summary: 'string' },
        defaultValue: { summary: '100%' },
      },
    },
  },
};

export const 기본값 = {
  args: {
    height: '200px',
    style: { width: '300px', border: '1px solid #000' },
  },
};
