import Flex from '@/components/layout/containers/Flex';
import styled from 'styled-components';

interface PageContentsProps {
  top?: React.ReactNode;
  children?: React.ReactNode;
  ratio?: (string | number)[];
}

const PageContents: React.FC<PageContentsProps> = ({
  top,
  children,
  ratio,
}) => {
  return (
    <OuterFlex column gap='16px'>
      {top}
      <InnerFlex gap='16px' ratio={ratio}>
        {children}
      </InnerFlex>
    </OuterFlex>
  );
};
export default PageContents;
const OuterFlex = styled(Flex)`
  align-items: stretch;
  flex: 1;
`;
const InnerFlex = styled(Flex)`
  width: 100%;
  flex: 1;
  align-items: stretch;
  & > div {
    flex: 1;
  }
`;
