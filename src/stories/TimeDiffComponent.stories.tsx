import TimeDiffComponent from '@/components/common/TimeDiffComponent';
import dayjs from 'dayjs';

export default {
  id: 'common-timediffcomponent',
  title: 'common/상태·정보/TimeDiffComponent',
  component: TimeDiffComponent,
  parameters: {
    docs: {
      description: {
        component: `
- 현재 시점과 비교하여 상대적인 시간(방금 전, n분 전, n일 전 등)을 표시하는 컴포넌트입니다.
- 10초마다 자동으로 갱신되어 최신 상태를 유지합니다.
- dayjs를 사용하여 시간 차를 계산합니다.
        `,
      },
    },
  },
  argTypes: {
    timeToCompare: {
      control: 'date',
      description: '비교 대상 시간 (Date 또는 dayjs 객체)',
    },
  },
};

const Template = (args) => <TimeDiffComponent {...args} />;

export const JustNow = Template.bind({});
JustNow.args = {
  timeToCompare: new Date(),
};

export const MinutesAgo = Template.bind({});
MinutesAgo.args = {
  timeToCompare: dayjs().subtract(5, 'minute').toDate(),
};

export const HoursAgo = Template.bind({});
HoursAgo.args = {
  timeToCompare: dayjs().subtract(3, 'hour').toDate(),
};

export const DaysAgo = Template.bind({});
DaysAgo.args = {
  timeToCompare: dayjs().subtract(10, 'day').toDate(),
};

export const MonthsAgo = Template.bind({});
MonthsAgo.args = {
  timeToCompare: dayjs().subtract(3, 'month').toDate(),
};

export const YearsAgo = Template.bind({});
YearsAgo.args = {
  timeToCompare: dayjs().subtract(2, 'year').toDate(),
};
