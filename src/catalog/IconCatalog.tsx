import { useEffect, useRef, useState } from 'react';
import styled from 'styled-components';

import Button from '@/components/common/Button';
import FormField from '@/components/common/FormField';
import QueryState from '@/components/common/QueryState';
import TypeInput from '@/components/common/TypeInput';
import { CatalogHeader, CatalogPage, CatalogTools } from './catalogStyles';
import { getIconCode, icons, type CatalogIcon } from './iconCatalogEntries';

function IconDetail({
  icon,
  onClose,
}: {
  icon: CatalogIcon;
  onClose: () => void;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [variantIndex, setVariantIndex] = useState(0);
  const [copyMessage, setCopyMessage] = useState('');
  const variant = icon.variants[variantIndex];
  const code = getIconCode(icon, variant);
  const Icon = icon.Icon;

  useEffect(() => {
    dialog.current?.showModal();
  }, []);

  async function copyCode() {
    try {
      await navigator.clipboard.writeText(code);
      setCopyMessage('사용 코드를 복사했습니다.');
    } catch {
      setCopyMessage('코드를 선택해 복사해 주세요.');
    }
  }

  return (
    <Detail ref={dialog} onClose={onClose} aria-labelledby='icon-detail-title'>
      <DetailHeader>
        <h2 id='icon-detail-title'>{icon.name}</h2>
        <Button onClick={() => dialog.current?.close()}>닫기</Button>
      </DetailHeader>
      {icon.variants.length > 1 && (
        <VariantList role='group' aria-label='아이콘 상태'>
          {icon.variants.map(({ name }, index) => (
            <Button
              key={name}
              size='small'
              type={variantIndex === index ? 'primary' : 'default'}
              aria-pressed={variantIndex === index}
              onClick={() => {
                setVariantIndex(index);
                setCopyMessage('');
              }}
            >
              {name}
            </Button>
          ))}
        </VariantList>
      )}
      <DetailPreview aria-hidden='true'>
        <Icon {...variant.props} />
      </DetailPreview>
      <Code>
        <code>{code}</code>
      </Code>
      <DetailHeader>
        <Button type='primaryLine' onClick={copyCode}>
          코드 복사
        </Button>
        <span role='status'>{copyMessage}</span>
      </DetailHeader>
    </Detail>
  );
}

export default function IconCatalog() {
  const [search, setSearch] = useState('');
  const [selected, setSelected] = useState<CatalogIcon>();
  const term = search.trim().toLowerCase();
  const matches = icons.filter(({ name, aliases, variants }) =>
    `${name} ${aliases} ${variants.map((variant) => variant.name).join(' ')}`
      .toLowerCase()
      .includes(term),
  );

  return (
    <CatalogPage>
      <CatalogHeader>
        <div>
          <h1>아이콘 모음</h1>
          <p>아이콘을 선택하면 원본 변형과 사용 코드를 확인할 수 있습니다.</p>
        </div>
        <a href='./?path=/story/gallery--overview' target='_top'>
          컴포넌트 모음
        </a>
      </CatalogHeader>
      <CatalogTools>
        <FormField label='아이콘 검색'>
          {(props) => (
            <TypeInput
              {...props}
              placeholder='이름 또는 용도 입력'
              value={search}
              onChange={(value) => setSearch(value ?? '')}
              maxLength={100}
            />
          )}
        </FormField>
        <span role='status'>{matches.length}개 아이콘</span>
      </CatalogTools>
      <QueryState
        status={matches.length ? 'success' : 'no-results'}
        message='검색 조건에 맞는 아이콘이 없습니다.'
      >
        <IconGrid>
          {matches.map((icon) => (
            <li key={icon.name}>
              <IconTile
                type='button'
                onClick={() => setSelected(icon)}
                aria-haspopup='dialog'
              >
                <IconPreview aria-hidden='true'>
                  <icon.Icon {...icon.variants[0].props} />
                </IconPreview>
                <span>{icon.name}</span>
              </IconTile>
            </li>
          ))}
        </IconGrid>
      </QueryState>
      {selected && (
        <IconDetail
          key={selected.name}
          icon={selected}
          onClose={() => setSelected(undefined)}
        />
      )}
    </CatalogPage>
  );
}

const IconGrid = styled.ul`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(118px, 1fr));
  gap: 8px;
  margin: 14px 0 0;
  padding: 0;
  list-style: none;
`;

const IconTile = styled.button`
  width: 100%;
  height: 100%;
  display: grid;
  justify-items: center;
  gap: 8px;
  padding: 10px 6px;
  border: 1px solid var(--color-border-table);
  border-radius: 6px;
  color: var(--color-font);
  background: var(--color-white);
  overflow-wrap: anywhere;

  &:hover,
  &:active {
    border-color: var(--color-primary);
    background: var(--color-primary-light);
  }

  &:focus-visible {
    outline: 2px solid var(--color-primary);
    outline-offset: 2px;
  }
`;

const IconPreview = styled.span`
  width: 100%;
  height: 52px;
  display: grid;
  place-items: center;

  svg {
    display: block;
    max-width: 100%;
    max-height: 48px;
  }
`;

const Detail = styled.dialog`
  width: min(540px, calc(100% - 24px));
  max-height: calc(100% - 24px);
  margin: auto;
  padding: 20px;
  border: 1px solid var(--color-border);
  border-radius: 8px;
  color: var(--color-font);
  background: var(--color-white);

  &::backdrop {
    background: var(--color-overlay);
  }
`;

const DetailHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 8px;

  h2 {
    margin: 0;
    font-size: var(--font-size-title);
  }
`;

const VariantList = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-top: 12px;
`;

const DetailPreview = styled(IconPreview)`
  height: 120px;
  margin-top: 14px;
  border: 1px solid var(--color-border-table);
  background: var(--color-background);

  svg {
    max-height: 106px;
  }
`;

const Code = styled.pre`
  margin: 12px 0;
  padding: 12px;
  overflow: auto;
  border: 1px solid var(--color-border-table);
  background: var(--color-background);
  color: var(--color-font);
  font-family: ui-monospace, monospace;
  line-height: 1.6;
`;
