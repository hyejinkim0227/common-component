import FileUpload from '@/components/common/FileUpload/index';
import { useState } from 'react';

export default {
  id: 'common-fileupload',
  title: 'common/파일·첨부/FileUpload',
  component: FileUpload,
  parameters: {
    docs: {
      description: {
        component: `
- 여러 개의 파일을 업로드할 수 있는 컴포넌트입니다.
- 파일 확장자, 최대 크기, 최대 개수 제한 등을 설정할 수 있습니다.
- 파일을 삭제하거나, 에러 메시지 및 안내 문구를 표시할 수 있습니다.

\`\`\`
import FileUpload from '@/components/common/FileUpload/index';
\`\`\`

`,
      },
    },
  },
  argTypes: {
    maxSize: {
      control: { type: 'number' },
      description: '파일 최대 크기 (bytes)',
      defaultValue: 5 * 1024 * 1024,
    },
    maxCnt: {
      control: { type: 'number' },
      description: '최대 업로드 파일 개수',
      defaultValue: 5,
    },
    disabled: {
      control: 'boolean',
      description: '버튼 비활성화 여부',
      defaultValue: false,
    },
    placeholder: {
      control: 'text',
      description: '안내 문구',
      defaultValue:
        'xls, xlsx, doc, docx, ppt, pptx, pdf, hwp, txt, jpg, png, dwg 형식의 파일만 첨부 가능',
    },
    accept: {
      control: 'text',
      description: '허용 파일 확장자',
      defaultValue:
        '.xls,.xlsx,.doc,.docx,.ppt,.pptx,.pdf,.hwp,.txt,.jpg,.jpeg,.png,.dwg',
    },
    error: {
      control: 'text',
      description: '에러 메시지',
    },
  },
};

const Template = (args) => {
  const [files, setFiles] = useState([]);

  return (
    <div style={{ maxWidth: 600 }}>
      <FileUpload
        {...args}
        onChangeFileData={(uploaded) => {
          console.log('✅ 파일 목록:', uploaded);
          setFiles(uploaded);
        }}
      />
      <div style={{ marginTop: 16 }}>
        <strong>파일 목록:</strong>
        <ul>
          {files.map((f, i) => (
            <li key={`${f.name}-${i}`}>
              {f.name} ({Math.round(f.size / 1024)} KB)
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export const Default = Template.bind({});
Default.args = {};

export const ErrorState = Template.bind({});
ErrorState.args = {
  error: '파일 형식이 올바르지 않습니다.',
};

export const MaxFileCountLimit = Template.bind({});
MaxFileCountLimit.args = {
  maxCnt: 2,
  placeholder: '최대 2개 파일까지 업로드할 수 있습니다.',
};

export const CustomAcceptExtensions = Template.bind({});
CustomAcceptExtensions.args = {
  accept: '.pdf,.zip',
  placeholder: 'PDF 또는 ZIP 파일만 첨부 가능합니다.',
};

export const Disabled = Template.bind({});
Disabled.args = {
  disabled: true,
};
