import { useState } from 'react';

import Button from '@/components/common/Button';
import Flex from '@/components/layout/containers/Flex';
import { Authorized } from '@/components/common/auth';
import { AuthRule } from '@/types/auth';
import { AuthOptionalProps } from '@/types/components';

type ChipFilterProps = AuthOptionalProps & {
  list?: Array<{ label: string; value: string | number }>;
  onSelect?: (item: any) => void;
  /** 권한이 없을 때 숨길지 여부 */
  hideIfUnauthorized?: boolean;
  /** 버튼 id 접두사. 각 버튼은 `${id}-0`, `${id}-1` … 형태가 됩니다. */
  id?: string;
  style?: React.CSSProperties;
};

const ChipFilter = ({
  list = [],
  onSelect,
  auth,
  hideIfUnauthorized = false,
  fallback = null,
  ...props
}: ChipFilterProps) => {
  const [isActive, setIsActive] = useState(0);

  const handleClick = (index, item) => {
    setIsActive(index);

    if (onSelect) {
      onSelect(item);
    }
  };
  return (
    <Authorized
      auth={auth}
      hideIfUnauthorized={hideIfUnauthorized}
      fallback={fallback}
    >
      <Flex gap='8px' lineBreak style={props.style}>
        <Button
          size='small'
          type={isActive === 0 ? 'primary' : 'default'}
          id={props.id && `${props.id}-0`}
          onClick={() => handleClick(0, null)}
        >
          전체
        </Button>
        {list.length > 0 &&
          list.map((item, _idx) => {
            return (
              <Button
                key={item.value}
                type={isActive === _idx + 1 ? 'primary' : 'default'}
                size='small'
                id={props.id && `${props.id}-${_idx + 1}`}
                onClick={() => handleClick(_idx + 1, item)}
              >
                {item.label}
              </Button>
            );
          })}
      </Flex>
    </Authorized>
  );
};

export default ChipFilter;
