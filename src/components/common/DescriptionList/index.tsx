import type { ReactNode } from 'react';
import styled from 'styled-components';

interface DescriptionItem {
  id: string;
  label: string;
  value?: ReactNode;
}

interface DescriptionListProps {
  items: readonly DescriptionItem[];
  columns?: 1 | 2;
  emptyValue?: ReactNode;
}

export default function DescriptionList({
  items,
  columns = 2,
  emptyValue = '—',
}: DescriptionListProps) {
  return (
    <List $columns={columns}>
      {items.map(({ id, label, value }) => (
        <Entry key={id}>
          <dt>{label}</dt>
          <dd>{value == null || value === '' ? emptyValue : value}</dd>
        </Entry>
      ))}
    </List>
  );
}

const List = styled.dl<{ $columns: 1 | 2 }>`
  display: grid;
  grid-template-columns: repeat(${({ $columns }) => $columns}, minmax(0, 1fr));
  gap: 1px;
  margin: 0;
  border: 1px solid var(--color-border-table);
  background: var(--color-border-table);
  color: var(--color-font);

  @media (max-width: 600px) {
    grid-template-columns: minmax(0, 1fr);
  }
`;

const Entry = styled.div`
  display: grid;
  grid-template-columns: minmax(90px, 32%) minmax(0, 1fr);
  background: var(--color-white);

  dt,
  dd {
    margin: 0;
    padding: 12px;
    overflow-wrap: anywhere;
  }

  dt {
    background: var(--color-background);
    font-weight: 600;
  }
`;
