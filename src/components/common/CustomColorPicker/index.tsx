import { useState, useEffect } from 'react';
import { HexColorPicker } from 'react-colorful';

import Button from '@/components/common/Button';
import TypeInput from '@/components/common/TypeInput';
import { useAuthority } from '@/hooks/useAuthority';
import { CustomColorPickerProps } from '@/types/components';

const CustomColorPicker = ({
  value = '',
  onChange,
  error,
  placeholder = '색상 도구를 사용하여 컬러를 선택해 주세요',
  auth,
  fallback = null,
}: CustomColorPickerProps) => {
  const { can } = useAuthority(auth);

  const [color, setColor] = useState(value);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (value) {
      setColor(value);
    }
  }, [value]);

  if (auth && !can) return fallback;

  const handleChange = (color) => {
    setColor(color);
    if (onChange) {
      onChange(color);
    }
  };
  return (
    <div style={{ position: 'relative' }}>
      <TypeInput
        placeholder={placeholder}
        value={color}
        onChange={(value) => handleChange(value)}
        onKeyDownEnter={() => setOpen(false)}
        onFocus={() => setOpen(true)}
        error={error}
        disabled
        after={<Button onClick={() => setOpen((prev) => !prev)}>선택</Button>}
      />
      {open && (
        <div
          style={{
            position: 'absolute',
            top: '100%',
            width: '100%',
            left: 0,
            zIndex: 10,
            marginTop: 4,
            boxShadow: '0 0 4px rgba(0,0,0,0.2)',
          }}
        >
          <HexColorPicker
            color={color}
            onChange={handleChange}
            style={{ width: '100%', height: '300px' }}
          />
        </div>
      )}
    </div>
  );
};

export default CustomColorPicker;
