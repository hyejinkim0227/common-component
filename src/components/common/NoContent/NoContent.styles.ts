import styled from 'styled-components';
import { StyledNoContentProps } from '@/types/styled';

const StyledNoContent = styled.div<StyledNoContentProps>`
  text-align: ${(props) => (props.$align ? props.$align : 'center')};
  align-self: center;
`;

export { StyledNoContent };
