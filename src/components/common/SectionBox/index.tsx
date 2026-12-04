import React from 'react';

import Text from '@/components/common/Text';

import {
  ContentArea,
  DescBox,
  DescList,
  TitleArea,
  Wrapper,
} from './SectionBox.styles';

interface SectionBoxProps {
  title?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
  result?: React.ReactNode;
}

const SectionBox = ({
  title,
  children,
  className,
  result,
}: SectionBoxProps) => {
  return (
    <Wrapper className={className}>
      {title && (
        <TitleArea>
          {typeof title === 'string' ? (
            <Text type='semiSmall'>{title}</Text>
          ) : (
            title
          )}
          {result && (
            <Text tag='span' type='semiSmall'>
              {result}
            </Text>
          )}
        </TitleArea>
      )}
      <ContentArea>{children}</ContentArea>
    </Wrapper>
  );
};

SectionBox.DescBox = DescBox;
SectionBox.DescList = ({
  columns,
  children,
  ...props
}: {
  columns?: number;
  children: React.ReactNode;
}) => (
  <DescList $columns={columns} {...props}>
    {children}
  </DescList>
);

export default SectionBox;
