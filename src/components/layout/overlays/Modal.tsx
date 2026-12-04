import Backdrop from '@mui/material/Backdrop';
import Modal from '@mui/material/Modal';
import Fade from '@mui/material/Fade';
import styled from 'styled-components';
import IconClose from '@/components/icons/close';
import Flex from '@/components/layout/containers/Flex';
import ScrollBox from '@/components/layout/containers/ScrollBox';
import Text from '@/components/common/Text';
import { ModalProps } from '@/types/components';
export const ModalBox = ({
  isOpen = false,
  handleClose,
  children,
  title,
  fixedBtn = false,
  buttons,
  size = 'medium',
  ...props
}: ModalProps) => {
  const sizes = {
    small: '396px',
    medium: '692px',
    large: '1328px',
  };
  const width = sizes[size] || size;

  return (
    <CustomModal
      open={isOpen}
      closeAfterTransition
      slots={{ backdrop: Backdrop }}
      slotProps={{
        backdrop: {
          timeout: 400,
        },
      }}
      {...props}
    >
      <Fade in={isOpen}>
        <BoxWrap>
          <Box
            $width={width}
            role='dialog'
            aria-modal='true'
            aria-labelledby={title ? 'modal-title' : undefined}
          >
            {title && (
              <Header>
                <Text type='subTitle' id='modal-title'>
                  {title}
                </Text>
                <CloseBtn
                  onClick={handleClose}
                  aria-label={title ? `${title} 모달 닫기` : '모달 닫기'}
                >
                  <IconClose />
                </CloseBtn>
              </Header>
            )}

            {fixedBtn ? (
              <>
                <ScrollBox
                  padding='12px 32px 34px'
                  height='calc(100vh - 222px)'
                >
                  {children}
                </ScrollBox>
                {buttons && (
                  <Footer justify='center' gap='8px'>
                    {buttons}
                  </Footer>
                )}
              </>
            ) : (
              <ScrollBox padding='12px 32px 34px' height='calc(100vh - 150px)'>
                {children}
                {buttons && (
                  <Flex
                    justify='center'
                    gap='8px'
                    style={{ marginTop: '24px' }}
                  >
                    {buttons}
                  </Flex>
                )}
              </ScrollBox>
            )}
          </Box>
        </BoxWrap>
      </Fade>
    </CustomModal>
  );
};

export default ModalBox;

const CustomModal = styled(Modal)`
  .MuiBackdrop-root {
    background-color: var(--color-overlay);
  }
`;
const BoxWrap = styled.div`
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  width: 100%;
  height: 100%;
  overflow: auto;
`;
const Box = styled.div<{ $width?: string }>`
  display: flex;
  flex-direction: column;
  position: relative;
  margin: auto;
  width: ${(props) => props.$width};
  padding-top: 20px;
  background-color: var(--color-white);
  border-radius: 8px;
`;
const Header = styled(Flex)`
  position: relative;
  padding: 12px 32px;
  flex: none;
`;
const Footer = styled(Flex)`
  padding: 18px 32px;
  flex: none;
  border-top: 1px solid var(--color-border-table);
`;
const CloseBtn = styled.button`
  position: absolute;
  right: 32px;
  top: 10px;
`;
