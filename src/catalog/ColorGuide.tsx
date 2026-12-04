import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import styled from 'styled-components';

import { CatalogHeader, CatalogPage } from './catalogStyles';

interface ColorToken {
  label: string;
  token: string;
  description?: string;
}

const grayScale: ColorToken[] = [
  ...[100, 200, 300, 400, 500, 600, 700, 800, 900].map((step) => ({
    label: `G-${step}`,
    token: `--color-gray-${step}`,
  })),
  { label: 'G-BK', token: '--color-gray-bk' },
];

const semantic: ColorToken[] = [
  {
    label: 'Error',
    token: '--color-error',
    description: '취소, 에러 등 부정적 상호작용에 사용되는 컬러로 도표에서는 위험 표시로 사용',
  },
  {
    label: 'Warning',
    token: '--color-warning',
    description: '주의 및 경고 상황에 사용되는 컬러로 도표에서는 주의 표시로 사용',
  },
  {
    label: 'Success',
    token: '--color-success',
    description: '성공, 완료 등 긍정적 상호작용에 사용되는 컬러로 도표에서는 안전 표시로 사용',
  },
];

const mainSteps = ['100', '200', '300', '400', '500', '600', '700', '800', '900', 'bk'];

const mainKeys = [
  {
    step: '100',
    description: '메인컬러의 서브로 사용되며 칩, 아이콘 등 컴포넌트 요소의 배경으로 사용',
  },
  {
    step: '600',
    description: '주요 메인 컬러로 모든 서비스 및 경험에서 기본 작업 색상으로 사용되는 대표 색상',
  },
  {
    step: '900',
    description: '메인 컬러의 서브로 사용되며 메인 컬러와 함께 강조의 의미로 사용되는 색상',
  },
];

const mainPalettes = [
  { color: 'red', name: 'Red', prefix: 'R' },
  { color: 'blue', name: 'Blue', prefix: 'B' },
] as const;

/** 스타일 가이드: 컬러 토큰. 값은 현재 테마(라이트/다크)의 CSS 변수에서 읽습니다. */
export default function ColorGuide() {
  const version = useThemeVersion();

  return (
    <CatalogPage>
      <CatalogHeader>
        <div>
          <h1>컬러</h1>
          <p>
            공통 컬러 토큰입니다. 표시된 값은 현재 테마(라이트/다크)에 적용된 값이며, 각 색상 위에
            마우스를 올리면 CSS 변수 이름을 볼 수 있습니다.
          </p>
        </div>
      </CatalogHeader>

      <Section aria-labelledby='color-gray'>
        <h2 id='color-gray'>Gray Scale</h2>
        <p>
          무채색 색상으로 White에서부터 Black까지 이루어지며 색상이 적용되는 UI의 특정 부분에 따라
          구분하여 사용하는 컬러입니다.
        </p>
        <TokenNote>
          <code>--color-gray-100</code> ~ <code>--color-gray-900</code>, <code>--color-gray-bk</code>,{' '}
          <code>--text-base</code>
        </TokenNote>
        <SwatchGrid $columns={5}>
          {grayScale.map((item) => (
            <Swatch key={item.token} {...item} version={version} />
          ))}
          <li style={{ gridColumn: '-2 / -1' }}>
            <Swatch label='text-base' token='--text-base' version={version} asItem={false} />
          </li>
        </SwatchGrid>
      </Section>

      <Section aria-labelledby='color-semantic'>
        <h2 id='color-semantic'>Semantic Color</h2>
        <p>
          Semantic Color는 UI요소의 기능 또는 정보 유형에 따라 의미를 강조하는 등의 목적으로 사용하는
          컬러입니다.
        </p>
        <SwatchGrid $columns={3} $gap={16}>
          {semantic.map((item) => (
            <Swatch key={item.token} {...item} version={version} size='large' />
          ))}
        </SwatchGrid>
      </Section>

      {mainPalettes.map(({ color, name, prefix }) => (
        <Section key={color} aria-labelledby={`color-main-${color}`} data-color={color}>
          <h2 id={`color-main-${color}`}>Main Color ({name})</h2>
          <p>Main Color는 대표 색상으로 포인트 및 액션 컴포넌트 색상으로 사용합니다.</p>
          <TokenNote>
            <code>--color-main-100</code> ~ <code>--color-main-900</code>, <code>--color-main-bk</code>
            {' · '}
            <code>--color-primary</code>(600), <code>--color-primary-light</code>(100),{' '}
            <code>--color-primary-dark</code>(900) · 적용: <code>data-color=&apos;{color}&apos;</code>
          </TokenNote>
          <SwatchGrid $columns={3} $gap={16}>
            {mainKeys.map(({ step, description }) => (
              <Swatch
                key={step}
                label={`${prefix}-${step}`}
                token={`--color-main-${step}`}
                description={description}
                version={version}
              />
            ))}
          </SwatchGrid>
          <SwatchGrid $columns={10} $gap={8}>
            {mainSteps.map((step) => (
              <Swatch
                key={step}
                label={`${prefix}-${step.toUpperCase()}`}
                token={`--color-main-${step}`}
                version={version}
                size='small'
              />
            ))}
          </SwatchGrid>
        </Section>
      ))}
    </CatalogPage>
  );
}

interface SwatchProps extends ColorToken {
  version: number;
  size?: 'small' | 'medium' | 'large';
  /** false면 li 없이 렌더링합니다. */
  asItem?: boolean;
}

function Swatch({ label, token, description, version, size = 'medium', asItem = true }: SwatchProps) {
  const chipRef = useRef<HTMLDivElement>(null);
  const [color, setColor] = useState<{ hex: string; light: boolean }>();

  useLayoutEffect(() => {
    if (!chipRef.current) return;
    setColor(readColor(getComputedStyle(chipRef.current).backgroundColor));
  }, [version]);

  const content = (
    <SwatchItem>
      <Chip
        ref={chipRef}
        title={`var(${token})`}
        $size={size}
        $light={color?.light ?? true}
        style={{ backgroundColor: `var(${token})` }}
      >
        {size !== 'large' && <strong>{label}</strong>}
        <span>{color?.hex ?? ''}</span>
      </Chip>
      {description && <Description>{description}</Description>}
    </SwatchItem>
  );

  return asItem ? <li>{content}</li> : content;
}

/** 테마(data-theme, data-color)가 바뀔 때마다 값을 다시 읽기 위한 카운터 */
function useThemeVersion() {
  const [version, setVersion] = useState(0);

  useEffect(() => {
    const observer = new MutationObserver(() => setVersion((prev) => prev + 1));
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['data-theme', 'data-color'],
    });
    return () => observer.disconnect();
  }, []);

  return version;
}

/** rgb(...) 문자열을 #RRGGBB와 밝기(글자색 결정용)로 바꿉니다. */
function readColor(rgb: string) {
  const [r = 0, g = 0, b = 0] = (rgb.match(/\d+(\.\d+)?/g) ?? []).map(Number);
  const hex = `#${[r, g, b].map((v) => Math.round(v).toString(16).padStart(2, '0')).join('')}`.toUpperCase();
  const luminance = [r, g, b]
    .map((v) => {
      const c = v / 255;
      return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
    })
    .reduce((sum, c, i) => sum + c * [0.2126, 0.7152, 0.0722][i], 0);
  // 흰 글자와 검은 글자 중 대비가 더 큰 쪽을 고릅니다.
  return { hex, light: (luminance + 0.05) / 0.05 > 1.05 / (luminance + 0.05) };
}

const Section = styled.section`
  display: flex;
  flex-direction: column;
  gap: 16px;
  margin-top: 48px;

  h2 {
    margin: 0;
    font-size: var(--font-size-title);
    font-weight: 600;
    line-height: 1.3;
    color: var(--color-title);
  }

  > p {
    margin: 0 0 8px;
    font-size: var(--font-size-semiSmall);
    line-height: 1.3;
  }
`;

const TokenNote = styled.div`
  margin: -16px 0 8px;
  font-size: var(--font-size-small);
  line-height: 1.5;
  color: var(--color-font-light);

  code {
    font-family: inherit;
    color: var(--color-gray-800);
  }
`;

const SwatchGrid = styled.ul<{ $columns: number; $gap?: number }>`
  display: grid;
  grid-template-columns: repeat(${({ $columns }) => $columns}, minmax(0, 1fr));
  gap: ${({ $gap = 16 }) => $gap}px;
  margin: 0;
  padding: 0;
  list-style: none;
`;

const SwatchItem = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
  height: 100%;
`;

const Chip = styled.div<{ $size: 'small' | 'medium' | 'large'; $light: boolean }>`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: ${({ $size }) => ($size === 'small' ? '20px 4px' : $size === 'large' ? '32px 20px' : '20px')};
  border-radius: 8px;
  font-size: var(--font-size-small);
  line-height: 1.3;
  text-align: center;
  /* 배경 밝기에 따라 대비가 큰 글자색을 씁니다. */
  color: ${({ $light }) => ($light ? '#1a1a1a' : '#ffffff')};

  strong {
    font-weight: 600;
  }

  span {
    font-weight: ${({ $size }) => ($size === 'large' ? 600 : 400)};
  }
`;

const Description = styled.p`
  margin: 0;
  font-size: var(--font-size-small);
  line-height: 1.3;
`;
