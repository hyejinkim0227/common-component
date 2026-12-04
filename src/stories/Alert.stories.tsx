import { AlertProvider } from '@/context/alert';
import Button from '@/components/common/Button';
import { useAlert } from '@/context/alert';

export default {
  id: 'global-alert',
  title: 'common/팝업·알림/Alert()',
  component: useAlert,
  parameters: {
    docs: {
      description: {
        component: `<ul>
          <li>Alert(title, message, buttons) : 비동기 함수</li>
          <li>타이틀, 내용, 버튼 설정이 가능</li>
          <li>Alert 실행 후 이후 로직이 멈추며, 확인 클릭 시 이후 로직이 이어집니다.</li>
        </ul>`,
      },
      source: {
        code: `

          import { useAlert } from "@/context/alert";

          const Example = () => {
            const { Alert } = useAlert();
            const handleClick = async () => {
              const result = await Alert(
                "선택한 메뉴를 삭제 하시겠습니까?",
                "상위 메뉴 삭제 시 하위 메뉴도 함께 삭제되며,\\n되돌릴 수 없습니다.",
                { submit: "저장", cancel: "취소" }
              );
            };
            return <button onClick={handleClick}>버튼</button>;
          };

        `,
      },
    },
  },
  decorators: [
    (Story) => (
      <AlertProvider>
        <Story />
      </AlertProvider>
    ),
  ],
  argTypes: {
    title: {
      control: 'text',
      description: 'Alert()의 첫번째 인자로 제목이 됩니다.',
      defaultValue: '선택한 메뉴를 삭제 하시겠습니까?',
      table: { type: { summary: 'string' } },
    },
    message: {
      control: 'text',
      description: 'Alert()의 두번째 인자로 내용이 됩니다.',
      defaultValue:
        '상위 메뉴 삭제 시 하위 메뉴도 함께 삭제되며,\n되돌릴 수 없습니다.',
      table: { type: { summary: 'string' } },
    },
    buttons: {
      control: 'object',
      description:
        "Alert()의 세번째 인자로 버튼을 지정합니다. 예: { submit: '확인', cancel: '취소' }",
      defaultValue: { submit: '저장', cancel: '취소' },
      table: { type: { summary: 'object' } },
    },
    label: {
      control: 'text',
      description: 'Alert을 호출하는 버튼의 텍스트입니다.',
      defaultValue: '버튼',
      table: { type: { summary: 'string' } },
    },
  },
};

const Template = (args) => {
  const { Alert } = useAlert();

  const handleClick = async () => {
    await Alert(args.title, args.message, args.buttons);
  };

  return <Button onClick={handleClick}>{args.label}</Button>;
};

export const 기본값 = Template.bind({});
기본값.args = {
  title: '선택한 메뉴를 삭제 하시겠습니까?',
  message: '상위 메뉴 삭제 시 하위 메뉴도 함께 삭제되며,\n되돌릴 수 없습니다.',
  buttons: { submit: '저장', cancel: '취소' },
  label: '기본 알림',
};

export const 취소없음 = Template.bind({});
취소없음.args = {
  title: '확인만 있는 알림',
  message: '취소 버튼이 없는 알림입니다.',
  buttons: { submit: '확인' },
  label: '취소없음',
};
