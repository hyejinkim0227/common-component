import styled from 'styled-components';
import EquipmentIcon from '@/components/icons/equipment';

interface EquipmentData {
  xCrd: number;
  yCrd: number;
  equipNm?: string;
  [key: string]: any;
}

interface Props {
  data?: EquipmentData[];
  onClick?: (item: EquipmentData) => void;
  isLabel?: boolean;
  cursor?: string;
}

export default function EquipmentMarker({
  data = [],
  onClick,
  isLabel = false,
  cursor,
}: Props) {
  return (
    <>
      {data.length > 0 &&
        data.map((equipment, i) => {
          const x = equipment.xCrd;
          const y = equipment.yCrd;
          const labelName = equipment?.equipNm;

          if (x == null || y == null) return null;

          return (
            <div key={i}>
              {isLabel && (
                <TitleBox style={{ left: `${x}%`, top: `${y}%` }}>
                  {labelName}
                </TitleBox>
              )}
              <IconWrapper
                as={onClick ? 'button' : 'span'}
                type={onClick ? 'button' : undefined}
                aria-label={onClick ? labelName || '장비 마커' : undefined}
                style={{
                  left: `${x}%`,
                  top: `${y}%`,
                  cursor: cursor ?? (onClick ? 'pointer' : 'default'),
                }}
                onClick={() => onClick && onClick(equipment)}
              >
                <EquipmentIcon />
              </IconWrapper>
            </div>
          );
        })}
    </>
  );
}

const IconWrapper = styled.div`
  position: absolute;
  transform: translate(-50%, -100%);
  z-index: 2;

  &:focus-visible {
    outline: 2px solid var(--color-primary);
    outline-offset: 2px;
  }
`;

const TitleBox = styled.div`
  display: flex;
  position: absolute;
  transform: translate(-50%, calc(-100% - 47px));
  color: #ffffff;
  background-color: var(--color-dash-overlay-80, rgba(0, 0, 0, 0.8));
  padding: 4px 8px;
  border-radius: 4px;
  word-break: keep-all;
  z-index: 3;
`;
