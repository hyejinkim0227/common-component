import type { ReactNode } from 'react';
import Highcharts from 'highcharts';
import loadAccessibility from 'highcharts/modules/accessibility';
import styled from 'styled-components';
import './hadongChartTheme.css';

loadAccessibility(Highcharts);

export default function ChartPreview({
  label,
  children,
  dashboard = true,
}: {
  label: string;
  children: ReactNode;
  dashboard?: boolean;
}) {
  return (
    <Figure aria-label={label}>
      <Caption>{label}</Caption>
      <Surface
        data-hadong-chart-theme={dashboard ? 'dark' : undefined}
        $dashboard={dashboard}
      >
        {children}
      </Surface>
    </Figure>
  );
}

const Figure = styled.figure`
  margin: 0;
  color: var(--color-font);
`;
const Caption = styled.figcaption`
  margin-bottom: 8px;
  font-size: 1rem;
  font-weight: 600;
`;
const Surface = styled.div<{ $dashboard: boolean }>`
  width: fit-content;
  max-width: 100%;
  overflow-x: auto;
  padding: 14px;
  border: 1px solid var(--color-border-table);
  border-radius: 4px;
  background: ${({ $dashboard }) =>
    $dashboard ? 'var(--dash-bg-area)' : '#fff'};
`;
