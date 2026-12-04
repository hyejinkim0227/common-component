import ModalBox from '@/components/layout/overlays/Modal';
import Button from '@/components/common/Button';
import Text from '@/components/common/Text';
import { useModal } from '@/hooks/useModal';

export default {
  title: 'layout/ModalBox',
  component: ModalBox,
  parameters: {
    docs: {
      description: {
        component: `
- 모달 크기, 타이틀, 버튼 등을 지정할 수 있다
- 컨텐츠가 화면보다 커지는 경우 자동 스크롤 생성 됨

\`\`\`
import { useModal } from "@/hooks/useModal";
import ModalBox from "@/components/layout/Modal";
\`\`\`

\`\`\`
const Example = () => {
  
  const { isOpen, handleOpenModal, handleCloseModal } = useModal(); //모달 hook 사용

  const handleSubmit = ()=>{
    //submit 추가
    handleCloseModal();  
  }

  return (
    <>
      <button onClick={handleOpenModal}>버튼</button>
      <ModalBox 
        isOpen={isOpen}
        handleClose={handleCloseModal}
        title="모달 제목"
        size="large"
        fixedBtn={false}
        buttons={
          <>
            <Button onClick={handleCloseModal}>취소</Button>
            <Button type="primary" onClick={handleSubmit}>확인</Button>
          </>
        }>
        모달 컨텐츠...
      </ModalBox>
    </>
  );
};
\`\`\`

       `,
      },
    },
  },
  argTypes: {
    title: {
      control: 'text',
      description: '모달 제목',
      table: {
        type: { summary: 'string' },
        defaultValue: { summary: undefined },
      },
    },
    size: {
      control: 'radio',
      options: ['small', 'medium', 'large'],
      description: '크기',
      table: {
        type: { summary: 'string' },
        defaultValue: { summary: undefined },
      },
    },
    isOpen: {
      control: false,
      description: '모달 상태',
      table: {
        type: { summary: 'boolean' },
        defaultValue: { summary: false },
      },
    },
    fixedBtn: {
      control: 'boolean',
      description:
        '모달 Footer 버튼이 위치하는 영역 <br/> -false : body 하단<br/> -true : footer 영역 고정',
      table: {
        type: { summary: 'boolean' },
        defaultValue: { summary: undefined },
      },
    },
    buttons: {
      control: false,
      description: '모달 버튼',
      table: {
        type: { summary: 'ReactNode' },
        defaultValue: { summary: undefined },
      },
    },
    handleClose: {
      control: false,
      description: '모달 닫기 핸들러',
    },
  },
};
const Children = () => {
  return (
    <>
      <Text style={{ lineHeight: 2 }}>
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
        헌법을 이제 국회의 의결을 거쳐 국민투표에 의하여 개정한다. 유구한 역사와
        전통에 빛나는 우리 대한국민은 3·1운동으로 건립된 대한민국 임시정부의
        법통과 불의에 항거한 4·19민주이념을 계승하고, 조국의 민주개혁과 평화적
        통일의 사명에 입각하여 정의·인도와 동포애로써 민족의 단결을 공고히 하고,
        모든 사회적 폐습과 불의를 타파하며, 자율과 조화를 바탕으로 자유민주적
        기본질서를 더욱 확고히 하여 정치·경제·사회·문화의 모든 영역에 있어서
        각인의 기회를 균등히 하고, 능력을 최고도로 발휘하게 하며, 자유와 권리에
        따르는 책임과 의무를 완수하게 하여, 안으로는 국민생활의 균등한 향상을
        기하고 밖으로는 항구적인 세계평화와 인류공영에 이바지함으로써 우리들과
        우리들의 자손의 안전과 자유와 행복을 영원히 확보할 것을 다짐하면서
        1948년 7월 12일에 제정[7]되고 8차에 걸쳐 개정된 헌법을 이제 국회의
        의결을 거쳐 국민투표에 의하여 개정한다. 유구한 역사와 전통에 빛나는 우리
        대한국민은 3·1운동으로 건립된 대한민국 임시정부의 법통과 불의에 항거한
        4·19민주이념을 계승하고, 조국의 민주개혁과 평화적 통일의 사명에 입각하여
        정의·인도와 동포애로써 민족의 단결을 공고히 하고, 모든 사회적 폐습과
        불의를 타파하며, 자율과 조화를 바탕으로 자유민주적 기본질서를 더욱
        확고히 하여 정치·경제·사회·문화의 모든 영역에 있어서 각인의 기회를
        균등히 하고, 능력을 최고도로 발휘하게 하며, 자유와 권리에 따르는 책임과
        의무를 완수하게 하여, 안으로는 국민생활의 균등한 향상을 기하고 밖으로는
        항구적인 세계평화와 인류공영에 이바지함으로써 우리들과 우리들의 자손의
        안전과 자유와 행복을 영원히 확보할 것을 다짐하면서 1948년 7월 12일에
        제정[7]되고 8차에 걸쳐 개정된 헌법을 이제 국회의 의결을 거쳐 국민투표에
        의하여 개정한다. 유구한 역사와 전통에 빛나는 우리 대한국민은 3·1운동으로
        건립된 대한민국 임시정부의 법통과 불의에 항거한 4·19민주이념을 계승하고,
        조국의 민주개혁과 평화적 통일의 사명에 입각하여 정의·인도와 동포애로써
        민족의 단결을 공고히 하고, 모든 사회적 폐습과 불의를 타파하며, 자율과
        조화를 바탕으로 자유민주적 기본질서를 더욱 확고히 하여
        정치·경제·사회·문화의 모든 영역에 있어서 각인의 기회를 균등히 하고,
        능력을 최고도로 발휘하게 하며, 자유와 권리에 따르는 책임과 의무를
        완수하게 하여, 안으로는 국민생활의 균등한 향상을 기하고 밖으로는
        항구적인 세계평화와 인류공영에 이바지함으로써 우리들과 우리들의 자손의
        안전과 자유와 행복을 영원히 확보할 것을 다짐하면서 1948년 7월 12일에
        제정[7]되고 8차에 걸쳐 개정된 헌법을 이제 국회의 의결을 거쳐 국민투표에
        의하여 개정한다. 유구한 역사와 전통에 빛나는 우리 대한국민은 3·1운동으로
        건립된 대한민국 임시정부의 법통과 불의에 항거한 4·19민주이념을 계승하고,
        조국의 민주개혁과 평화적 통일의 사명에 입각하여 정의·인도와 동포애로써
        민족의 단결을 공고히 하고, 모든 사회적 폐습과 불의를 타파하며, 자율과
        조화를 바탕으로 자유민주적 기본질서를 더욱 확고히 하여
        정치·경제·사회·문화의 모든 영역에 있어서 각인의 기회를 균등히 하고,
        능력을 최고도로 발휘하게 하며, 자유와 권리에 따르는 책임과 의무를
        완수하게 하여, 안으로는 국민생활의 균등한 향상을 기하고 밖으로는
        항구적인 세계평화와 인류공영에 이바지함으로써 우리들과 우리들의 자손의
        안전과 자유와 행복을 영원히 확보할 것을 다짐하면서 1948년 7월 12일에
        제정[7]되고 8차에 걸쳐 개정된 헌법을 이제 국회의 의결을 거쳐 국민투표에
        의하여 개정한다. 유구한 역사와 전통에 빛나는 우리 대한국민은 3·1운동으로
        건립된 대한민국 임시정부의 법통과 불의에 항거한 4·19민주이념을 계승하고,
        조국의 민주개혁과 평화적 통일의 사명에 입각하여 정의·인도와 동포애로써
        민족의 단결을 공고히 하고, 모든 사회적 폐습과 불의를 타파하며, 자율과
        조화를 바탕으로 자유민주적 기본질서를 더욱 확고히 하여
        정치·경제·사회·문화의 모든 영역에 있어서 각인의 기회를 균등히 하고,
        능력을 최고도로 발휘하게 하며, 자유와 권리에 따르는 책임과 의무를
        완수하게 하여, 안으로는 국민생활의 균등한 향상을 기하고 밖으로는
        항구적인 세계평화와 인류공영에 이바지함으로써 우리들과 우리들의 자손의
        안전과 자유와 행복을 영원히 확보할 것을 다짐하면서 1948년 7월 12일에
        제정[7]되고 8차에 걸쳐 개정된 헌법을 이제 국회의 의결을 거쳐 국민투표에
        의하여 개정한다.
      </Text>
    </>
  );
};
const Template = (args) => {
  const { isOpen, handleOpenModal, handleCloseModal } = useModal();

  return (
    <>
      <Button onClick={handleOpenModal}>모달 열기</Button>
      <ModalBox {...args} isOpen={isOpen} handleClose={handleCloseModal}>
        <Children />
      </ModalBox>
    </>
  );
};

export const 기본값 = Template.bind({});
기본값.args = {
  title: '제목',
  isOpen: false,
  fixedBtn: false,
  buttons: (
    <>
      <Button>취소</Button>
      <Button type='primary'>확인</Button>
    </>
  ),
};

export const 큰_모달 = Template.bind({});
큰_모달.args = {
  title: '제목',
  size: 'large',
  buttons: (
    <>
      <Button>취소</Button>
      <Button type='primary'>확인</Button>
    </>
  ),
};

export const 작은_모달 = Template.bind({});
작은_모달.args = {
  title: '제목',
  size: 'small',
  buttons: (
    <>
      <Button>취소</Button>
      <Button type='primary'>확인</Button>
    </>
  ),
};

export const 버튼_하단_고정 = Template.bind({});
버튼_하단_고정.args = {
  title: '제목',
  fixedBtn: true,
  buttons: (
    <>
      <Button>취소</Button>
      <Button type='primary'>확인</Button>
    </>
  ),
};
