import DragAndDrop from '@/components/common/DragAndDrop';
import { useState } from 'react';
import styled from 'styled-components';

export default {
  id: 'common-draganddrop',
  title: 'common/파일·첨부/DragAndDrop',
  component: DragAndDrop,
  parameters: {
    docs: {
      description: {
        component: `
- 드래그 앤 드롭으로 아이템 순서를 변경할 수 있는 컴포넌트입니다.
- 여러 컨테이너에서 독립적으로 사용할 수 있습니다.
- 순서 변경 시 콜백 함수를 통해 변경된 순서를 전달받을 수 있습니다.

\`\`\`
import DragAndDrop from '@/components/common/DragAndDrop';
\`\`\`

        `,
      },
    },
  },
  argTypes: {
    items: {
      description:
        '드래그 가능한 아이템 배열. 각 항목은 id와 content를 포함합니다.',
      control: { type: 'object' },
    },
    onReorder: {
      description: '아이템 순서가 변경될 때 호출되는 콜백 함수',
      action: 'reordered',
    },
  },
};

const Template = (args) => <DragAndDrop {...args} />;

export const Default = Template.bind({});
Default.args = {
  items: [
    { id: 1, content: '첫 번째 항목' },
    { id: 2, content: '두 번째 항목' },
    { id: 3, content: '세 번째 항목' },
  ],
};

export const WithCustomContent = Template.bind({});
WithCustomContent.args = {
  items: [
    {
      id: 1,
      content: (
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <strong>Task 1</strong>
          <span style={{ color: '#999' }}>- High Priority</span>
        </div>
      ),
    },
    {
      id: 2,
      content: (
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <strong>Task 2</strong>
          <span style={{ color: '#999' }}>- Medium Priority</span>
        </div>
      ),
    },
    {
      id: 3,
      content: (
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <strong>Task 3</strong>
          <span style={{ color: '#999' }}>- Low Priority</span>
        </div>
      ),
    },
  ],
};

export const WithCheckbox = () => {
  const [items] = useState([
    { id: 1, content: 'item1' },
    { id: 2, content: 'item2' },
    { id: 3, content: 'item3' },
    { id: 4, content: 'item4' },
    { id: 5, content: 'item5' },
  ]);

  const [selectedItems, setSelectedItems] = useState<(string | number)[]>([]);

  return (
    <div>
      <DragAndDrop
        items={items}
        check={true}
        selectedItems={selectedItems}
        onSelectItems={(items) => {
          setSelectedItems(items);
          console.log('Selected items:', items);
        }}
      />

      <LogContainer>
        <h3>선택된 항목</h3>
        {selectedItems.length === 0 ? (
          <p style={{ color: '#999' }}>항목을 선택해보세요.</p>
        ) : (
          <p>선택된 ID: {selectedItems.map((id) => `${id}`).join(', ')}</p>
        )}
      </LogContainer>
    </div>
  );
};

export const InteractiveExample = () => {
  const [items, setItems] = useState([
    { id: 1, content: '첫 번째 항목' },
    { id: 2, content: '두 번째 항목' },
    { id: 3, content: '세 번째 항목' },
    { id: 4, content: '네 번째 항목' },
    { id: 5, content: '다섯 번째 항목' },
  ]);

  const [log, setLog] = useState<string[]>([]);

  const handleReorder = (reorderedItems: any[]) => {
    setItems(reorderedItems);
    const newLog = `순서 변경: ${reorderedItems.map((item) => item.content).join(' → ')}`;
    setLog((prev) => [newLog, ...prev].slice(0, 5));
  };

  return (
    <div>
      <DragAndDrop items={items} onReorder={handleReorder} />

      <LogContainer>
        <h3>변경 로그</h3>
        {log.length === 0 ? (
          <p style={{ color: '#999' }}>
            아이템을 드래그하여 순서를 변경해보세요.
          </p>
        ) : (
          <ul>
            {log.map((entry, index) => (
              <li key={`${entry}-${index}`}>{entry}</li>
            ))}
          </ul>
        )}
      </LogContainer>
    </div>
  );
};

const LogContainer = styled.div`
  margin-top: 24px;
  padding: 16px;
  background-color: #f5f5f5;
  border-radius: 4px;

  h3 {
    margin: 0 0 12px 0;
    font-size: 14px;
    font-weight: 600;
  }

  ul {
    margin: 0;
    padding: 0;
    list-style: none;
  }

  li {
    padding: 8px 0;
    font-size: 13px;
    color: #666;
    border-bottom: 1px solid #e0e0e0;

    &:last-child {
      border-bottom: none;
    }
  }
`;
