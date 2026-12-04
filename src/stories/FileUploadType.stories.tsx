import FileUploadWithPreview from '@/components/common/FileUploadType';

export default {
  id: 'common-fileuploadwithpreview',
  title: 'common/파일·첨부/FileUploadWithPreview',
  component: FileUploadWithPreview,
  parameters: {
    docs: {
      description: {
        component: `
- 이미지 미리보기 기능이 포함된 드래그 앤 드롭 파일 업로드 컴포넌트입니다.

\`\`\`
import FileUploadWithPreview from '@/components/common/FileUploadType';
\`\`\`
      `,
      },
    },
  },
  argTypes: {
    maxSize: {
      control: { type: 'number' },
      description: '파일 최대 크기 (bytes)',
      defaultValue: 10 * 1024 * 1024,
    },
    maxCnt: {
      control: { type: 'number' },
      description: '업로드 가능한 최대 파일 개수',
      defaultValue: 5,
    },
    disabled: {
      control: 'boolean',
      description: '업로드 비활성화 여부',
      defaultValue: false,
    },
    helpText: {
      control: 'boolean',
      description: '도움말 문구 표시 여부',
      defaultValue: true,
    },
    helpTextCustom: {
      control: 'text',
      description: '사용자 지정 도움말 문구',
    },
  },
};

const Template = (args) => {
  return (
    <div style={{ maxWidth: '600px' }}>
      <FileUploadWithPreview {...args} />
    </div>
  );
};

export const Default = Template.bind({});
Default.args = {};

export const CustomHelpText = Template.bind({});
CustomHelpText.args = {
  helpTextCustom: '10MB 이하의 PNG 파일만 업로드 가능합니다.',
};

export const Disabled = Template.bind({});
Disabled.args = {
  disabled: true,
};
