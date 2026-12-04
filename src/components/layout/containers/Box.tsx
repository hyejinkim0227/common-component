import styled from 'styled-components';
import Flex from '@/components/layout/containers/Flex';
import Text from '@/components/common/Text';
import { useState } from 'react';
import IconButton from '@/components/common/IconButton';
import IconArrow from '@/components/icons/arrows';

interface BoxProps {
  title?: React.ReactNode;
  buttons?: React.ReactNode;
  top?: React.ReactNode;
  bottom?: React.ReactNode;
  children?: React.ReactNode;
  arrow?: boolean;
  defaultFolded?: boolean;
  [key: string]: any;
}

const Box: React.FC<BoxProps> = ({
  title,
  buttons,
  top,
  children,
  arrow = false, // 화살표(토글) 활성화 여부
  defaultFolded = false, // 초기 접힘 상태
  ...props
}) => {
  const [folded, setFolded] = useState(defaultFolded);

  return (
    <StyledBox $folded={folded} {...props}>
      {title && (
        // <BoxHeader>
        //   <Text type='subTitle'>{title}</Text>
        //   {top && top}
        // </BoxHeader>
        <BoxHeader $folded={folded}>
          <Flex width='100%' justify='space-between'>
            <Text type='subTitle'>{title}</Text>
            {arrow && (
              <IconButton
                onClick={() => setFolded(!folded)}
                aria-label={folded ? '펼치기' : '접기'}
              >
                {folded ? (
                  <IconArrow type='down' width='20px' height='20px' />
                ) : (
                  <IconArrow type='up' width='20px' height='20px' />
                )}
              </IconButton>
            )}
          </Flex>
          {top}
        </BoxHeader>
      )}
      {!folded && (
        <BoxBody>
          {children}

          {buttons && <ButtonBox>{buttons}</ButtonBox>}
        </BoxBody>
      )}

      {/* <BoxBody>
        {children}

        {buttons && <ButtonBox>{buttons}</ButtonBox>}
      </BoxBody> */}
    </StyledBox>
  );
};
export default Box;

const StyledBox = styled(Flex)`
  width: 100%;
  flex-direction: column;
  padding: 24px;
  border-radius: 8px;
  box-shadow: var(--shadow-bg);
  background-color: var(--color-white);
  gap: 0px;
`;
const BoxHeader = styled(Flex)`
  width: 100%;
  margin-bottom: ${({ $folded }) => ($folded ? '0' : '16px')};
  flex: none;
  justify-content: space-between;
`;
const BoxBody = styled.div`
  width: 100%;
  flex: 1;
  position: relative;
`;
const ButtonBox = styled(Flex)`
  justify-content: center;
  margin: 40px auto 0;
  gap: 8px;
`;
