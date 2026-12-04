import { useEffect, useState } from 'react';
import styled from 'styled-components';

import Button from '@/components/common/Button';
import FormField from '@/components/common/FormField';
import QueryState from '@/components/common/QueryState';
import TypeInput from '@/components/common/TypeInput';
import { CatalogHeader, CatalogPage, CatalogTools } from './catalogStyles';

type Entry = {
  id: string;
  title: string;
  type: 'story' | 'docs';
  name: string;
};
type ComponentEntry = {
  title: string;
  name: string;
  category: string;
  thumbnail: string;
  detail: Entry;
  storyCount: number;
};

const categories: Record<string, string> = {
  예제: '화면 예제',
  '버튼·조작': '버튼·조작',
  '입력·선택': '입력·선택',
  '탐색·필터': '탐색·필터',
  '목록·테이블': '목록·테이블',
  '상태·정보': '상태·정보',
  '팝업·알림': '팝업·알림',
  '파일·첨부': '파일·첨부',
  '지도·마커': '지도·마커',
  common: '기타 공통',
  layout: '레이아웃',
  차트: '차트',
};

const searchAliases: Record<string, string> = {
  ChartApparentTemp: 'ApparentTempChart 체감온도 임계선',
  ChartHourlyBarLine: 'HourlyBarLineChart 시간대별 막대 꺾은선 혼합',
  ChartRound: 'RoundChart 원형 진행률',
  ChartSensorTrend: 'SensorTrendChart 센서 추이 영역 꺾은선',
  ChartWeeklyBar: 'WeeklyBarChart 주간 막대',
  CircleMarker: '원형 지도 마커 위치',
  EquipmentMarker: '장비 마커 위치',
  FavoriteMenu: '메뉴 즐겨찾기 팝업 설정',
  FloorTabs: '세로 층 선택 탭 인원수',
  PageTab: '페이지 탭 메뉴 닫기',
  CustomTab: '밑줄 기본형 박스형 탭',
  NotificationPopup: '센서 경보 알림 팝업',
  PersonWithCompany: '근로자 이름 회사 소속',
  RiskDot: '위험도 상태 점',
  StatusBadge: '승인 반려 상태 배지',
  ErrorBoundary: '렌더링 오류 예외 화면 복구 재시도',
  '게시판 리스트': '게시판 목록 검색 등록 수정 삭제 테이블',
  Accordion: '아코디언 펼치기',
  Breadcrumb: '브레드크럼 현재 위치 메뉴 경로',
  PageLayout: '페이지 레이아웃 콘텐츠 영역 제목 안내문구 1단 2단 필터형',
  Button: '버튼',
  ButtonGroup: '버튼 그룹',
  Checkbox: '체크박스',
  CustomDatePicker: '날짜 달력',
  CustomSelect: '셀렉트 드롭다운 선택 상자',
  CustomTimePicker: '시간',
  DescriptionList: '상세 항목',
  FileUpload: '첨부 업로드 파일',
  FormField: '입력 라벨',
  IconButton: '아이콘 버튼',
  LoadingSpinner: '로딩 스피너',
  ModalBox: '모달 팝업',
  Pagination: '페이지 이동',
  QueryState: '로딩 빈 상태 오류 재시도',
  Radio: '라디오',
  StatusLabel: '상태 배지',
  Switch: '스위치 토글',
  TableList: '목록 테이블 표',
  TableToolbar: '목록 도구',
  Textarea: '여러 줄 입력',
  Toast: '토스트 알림',
  Tooltip: '툴팁 도움말',
  TypeInput: '텍스트 입력',
  Tree: '트리',
};

function categoryOf(title: string) {
  const [root, group, name] = title.split('/');
  return root === 'common' &&
    name &&
    Object.hasOwnProperty.call(categories, group)
    ? group
    : root;
}

function groupStories(entries: Entry[]): ComponentEntry[] {
  const groups = new Map<string, Entry[]>();
  for (const entry of entries) {
    const category = categoryOf(entry.title);
    if (!Object.hasOwnProperty.call(categories, category)) continue;
    const group = groups.get(entry.title) ?? [];
    group.push(entry);
    groups.set(entry.title, group);
  }

  return Array.from(groups, ([title, group]) => {
    const stories = group.filter(({ type }) => type === 'story');
    return {
      title,
      name: title.split('/').pop() ?? title,
      category: categoryOf(title),
      thumbnail: group[0].id.split('--')[0],
      detail: group.find(({ type }) => type === 'docs') ?? stories[0],
      storyCount: stories.length,
    };
  }).sort((a, b) => a.name.localeCompare(b.name, 'ko'));
}

function storyUrl(entry: Entry) {
  return `./?path=/${entry.type}/${encodeURIComponent(entry.id)}`;
}

export type CatalogMainColor = 'blue' | 'red';

function Thumbnail({
  name,
  theme,
  mainColor,
}: {
  name: string;
  theme: 'light' | 'dark';
  mainColor: CatalogMainColor;
}) {
  const themeSuffix = theme === 'dark' ? '-dark' : '';
  // 메인 컬러가 들어간 컴포넌트만 -red 썸네일이 있습니다. 없으면 기본(Blue) 썸네일을 씁니다.
  const sources = [
    ...(mainColor === 'red' ? [`./catalog/${name}-red${themeSuffix}.webp`] : []),
    `./catalog/${name}${themeSuffix}.webp`,
  ];
  const [sourceIndex, setSourceIndex] = useState(0);
  const src = sources[sourceIndex];
  return (
    <Preview>
      {!src ? (
        <span>미리보기 열기</span>
      ) : (
        <img
          src={src}
          alt=''
          width={544}
          height={240}
          loading='lazy'
          onError={() => setSourceIndex((index) => index + 1)}
        />
      )}
    </Preview>
  );
}

export default function StoryCatalog({
  theme,
  mainColor = 'blue',
}: {
  theme: 'light' | 'dark';
  mainColor?: CatalogMainColor;
}) {
  const [entries, setEntries] = useState<ComponentEntry[]>();
  const [failed, setFailed] = useState(false);
  const [attempt, setAttempt] = useState(0);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('');

  useEffect(() => {
    const controller = new AbortController();
    fetch('./index.json', { signal: controller.signal })
      .then((response) => {
        if (!response.ok) throw new Error('Story index unavailable');
        return response.json() as Promise<{ entries: Record<string, Entry> }>;
      })
      .then((index) => setEntries(groupStories(Object.values(index.entries))))
      .catch(() => {
        if (!controller.signal.aborted) setFailed(true);
      });
    return () => controller.abort();
  }, [attempt]);

  const term = search.trim().toLowerCase();
  const matches = (entries ?? []).filter(
    (item) =>
      (!category || item.category === category) &&
      `${item.title} ${categories[item.category]} ${searchAliases[item.name] ?? ''}`
        .toLowerCase()
        .includes(term),
  );
  const sections = Object.entries(categories)
    .map(([key, label]) => ({
      key,
      label,
      items: matches.filter((item) => item.category === key),
    }))
    .filter(({ items }) => items.length > 0);
  const filters = Object.entries(categories).filter(([key]) =>
    entries?.some((item) => item.category === key),
  );
  const status = failed
    ? 'error'
    : !entries
      ? 'loading'
      : matches.length
        ? 'success'
        : 'no-results';

  return (
    <CatalogPage>
      <CatalogHeader>
        <div>
          <h1>공통 컴포넌트</h1>
          <p>
            카드를 선택하면 상태별 예제, 사용 코드 및 속성을 볼 수 있습니다.
          </p>
        </div>
        <a href='./?path=/story/gallery--icons' target='_top'>
          아이콘 모음
        </a>
      </CatalogHeader>
      <CatalogTools>
        <FormField label='컴포넌트 검색'>
          {(props) => (
            <TypeInput
              {...props}
              value={search}
              onChange={(value) => setSearch(value ?? '')}
              placeholder='이름 또는 용도 입력'
              maxLength={100}
            />
          )}
        </FormField>
        <Filters role='group' aria-label='컴포넌트 분류'>
          {[['', '전체'], ...filters].map(([value, label]) => (
            <Button
              key={value}
              type={category === value ? 'primary' : 'default'}
              size='small'
              aria-pressed={category === value}
              onClick={() => setCategory(value)}
            >
              {label}
            </Button>
          ))}
        </Filters>
      </CatalogTools>
      {entries && (
        <ResultCount role='status'>
          {matches.length}개 컴포넌트 및 화면 예제
        </ResultCount>
      )}
      <QueryState
        status={status}
        onRetry={() => {
          setFailed(false);
          setAttempt((current) => current + 1);
        }}
      >
        {sections.map(({ key, label, items }, index) => (
          <CatalogSection
            key={key}
            aria-labelledby={`catalog-section-${index}`}
          >
            <h2 id={`catalog-section-${index}`}>{label}</h2>
            <CatalogCards items={items} theme={theme} mainColor={mainColor} />
          </CatalogSection>
        ))}
      </QueryState>
    </CatalogPage>
  );
}

function CatalogCards({
  items,
  theme,
  mainColor,
}: {
  items: ComponentEntry[];
  theme: 'light' | 'dark';
  mainColor: CatalogMainColor;
}) {
  return (
    <CardGrid>
      {items.map((item) => (
        <li key={item.title}>
          <Card href={storyUrl(item.detail)} target='_top'>
            <Thumbnail
              key={`${theme}-${mainColor}`}
              name={item.thumbnail}
              theme={theme}
              mainColor={mainColor}
            />
            <CardCaption>
              <strong>{item.name}</strong>
              <span>
                {categories[item.category]} · 예제 {item.storyCount}개
              </span>
            </CardCaption>
          </Card>
        </li>
      ))}
    </CardGrid>
  );
}

const CatalogSection = styled.section`
  margin-top: 20px;

  h2 {
    margin: 0 0 10px;
    font-size: var(--font-size-title);
  }
`;

const Filters = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
`;

const ResultCount = styled.p`
  margin: 14px 0 10px;
  font-size: var(--font-size);
`;

const CardGrid = styled.ul`
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 12px;
  padding: 0;
  margin: 0;
  list-style: none;

  @media (max-width: 760px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  @media (max-width: 440px) {
    grid-template-columns: minmax(0, 1fr);
  }
`;

const Card = styled.a`
  display: grid;
  height: 100%;
  border: 1px solid var(--color-border-table);
  border-radius: 8px;
  color: var(--color-font);
  overflow: hidden;
  text-decoration: none;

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

const Preview = styled.div`
  aspect-ratio: 544 / 240;
  display: grid;
  place-items: center;
  overflow: hidden;
  border-bottom: 1px solid var(--color-border-table);
  background: var(--color-background);
  font-size: var(--font-size);

  img {
    display: block;
    width: 100%;
    height: 100%;
  }

  img {
    object-fit: cover;
  }
`;

const CardCaption = styled.div`
  display: grid;
  gap: 4px;
  padding: 11px 14px;
  overflow-wrap: anywhere;
  line-height: 1.4;

  strong {
    font-size: 1rem;
  }
  span {
    font-size: var(--font-size);
  }
`;
