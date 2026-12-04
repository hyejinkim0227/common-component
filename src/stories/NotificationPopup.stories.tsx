import { useEffect, useRef, useState, type ComponentProps } from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { MemoryRouter } from 'react-router-dom';
import Button from '@/components/common/Button';
import NotificationPopup from '@/components/common/NotificationPopup';

const sensorAlarm = {
  type: 'SENSOR_ALARM',
  sensorType: 'TILT',
  ntcnHstryNo: 1,
  sensorName: '기울기-01',
  installLocationName: 'A동 3층',
  alarmStatus: 'RISK',
  ntcnDt: '2026-09-15T16:30:00',
  measurements: [
    { type: 'X', value: 21.5, status: 'RISK' },
    { type: 'Y', value: -8.23, status: 'ALRT' },
    { type: 'Z', value: 3, status: 'WARN' },
  ],
};

function PopupExample(args: ComponentProps<typeof NotificationPopup>) {
  const [open, setOpen] = useState(false);
  const [notice, setNotice] = useState('');
  const dialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    if (open && !dialog.current?.open) dialog.current?.showModal();
  }, [open]);

  return (
    <MemoryRouter>
      <Button
        type='primary'
        onClick={() => {
          setNotice('');
          setOpen(true);
        }}
      >
        알림 열기
      </Button>
      <p role='status'>{notice}</p>
      <dialog
        ref={dialog}
        aria-label='긴급 알림'
        onClose={() => setOpen(false)}
        style={{
          inset: 0,
          width: '100vw',
          height: '100dvh',
          maxWidth: 'none',
          maxHeight: 'none',
          margin: 0,
          border: 0,
          padding: 0,
          background: 'transparent',
        }}
      >
        {open && (
          <NotificationPopup
            {...args}
            isOpen
            playSound={false}
            handleClose={() => dialog.current?.close()}
            onRead={() => setNotice('예제 알림을 확인했습니다.')}
          />
        )}
      </dialog>
    </MemoryRouter>
  );
}

const meta = {
  id: 'common-notificationpopup',
  title: 'common/팝업·알림/NotificationPopup',
  component: NotificationPopup,
  args: { isOpen: true, handleClose: () => {}, data: sensorAlarm },
  render: (args) => <PopupExample {...args} />,
} satisfies Meta<typeof NotificationPopup>;
export default meta;

type Story = StoryObj<typeof meta>;
export const TiltAlarm: Story = { name: '센서 기울기 경보' };
export const GeneralAlarm: Story = {
  name: '일반 알림',
  args: {
    data: {
      ntcnHstryNo: 2,
      type: 'GENERAL',
      title: '현장 공지',
      body: '샘플 알림입니다.',
      ntcnDt: '2026-09-15T16:30:00',
    },
  },
};
