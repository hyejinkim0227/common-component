# Common Components

`scsms-frontend`의 공통 UI를 로컬에서 살펴보는 React · TypeScript · styled-components Storybook입니다. 원본 컴포넌트의 스타일과 Pretendard, 색상 토큰을 함께 가져왔습니다.

## 실행

Node.js 20.19 이상 또는 22.12 이상이 필요합니다. `nvm`을 쓰는 경우 프로젝트에서 `nvm use`로 버전을 선택하세요.

```sh
cd ~/Desktop/hyejin/common-component
npm ci
npm run dev
```

[갤러리 열기](http://127.0.0.1:6006/?path=/story/gallery--overview)

- **갤러리 → 한눈에 보기**에서 실제 스토리 미리보기 카드로 공통 컴포넌트, 차트, 레이아웃, 전역 UI, 화면 예제를 둘러봅니다. 이름과 일부 한국어 용도로 검색하거나 분류를 선택할 수 있습니다.
- 카드를 누르면 상세 **Docs**에서 상태별 스토리와 사용 코드를 확인할 수 있습니다. 개별 스토리의 **Controls**에서는 조절 가능한 속성을 직접 바꿀 수 있습니다.
- [아이콘 모음](http://127.0.0.1:6006/?path=/story/gallery--icons)에는 `scsms-frontend`와 `hadong-front`의 아이콘 82개가 있습니다. 브랜드 로고는 목록에서 제외했습니다. 아이콘을 누르면 지원되는 변형을 비교하고 코드 예제를 복사할 수 있습니다.
- 상단의 페인트브러시 메뉴에서 라이트와 다크 테마를 선택합니다.
- 새 예제는 `src/stories/`에 `*.stories.tsx` 파일로 추가합니다. `common/`, `차트/`, `layout/`, `Global/`, `예제/` 제목을 사용하면 갤러리에 자동으로 나타납니다. 카드 썸네일은 `public/catalog/<스토리 그룹 ID>.webp`와 `<스토리 그룹 ID>-dark.webp`를 사용합니다.
- `npm run build`는 정적 결과물 `storybook-static/`을 생성합니다.

## 하동 프로젝트에서 추가한 예제

- **공통 UI**에는 중복 선택을 막는 행 추가·삭제, 센서 알림, 장비 마커, 원형 위치 표시, 소속 표기, 위험도 점, 상태 배지를 추가했습니다.
- **차트**에는 원형 진행률, 주간 막대, 시간대별 막대·영역 혼합, 센서 꺾은선·영역 추이, 체감온도와 임계선 비교가 있습니다. 하동 대시보드 차트의 원래 색상은 스토리 내부에 적용합니다.
- 하동 기능 예제는 샘플 데이터로 실행됩니다. 운영 알림 구독·인증·지도 연동은 원본 앱의 범위입니다.

## 로그인 화면 예제

[예제 → 로그인](http://127.0.0.1:6006/?path=/story/responsive-login--default)에서 GH-Safety 로그인 화면을 확인합니다. 큰 화면에는 로그인 폼과 사업 목록이 나란히 표시되며, 모바일에서는 로그인 폼 아래로 사업 목록이 이동합니다. 예제 입력으로 사용자 유형 전환, 비밀번호 표시, 유효성 검사와 예제 응답을 확인할 수 있습니다. 운영 인증 서버를 호출하지 않습니다. 로그인 입력은 기존 `size="auto"` 프리셋으로 가용 너비를 사용하고, 원본 로그인과 같은 48px 높이를 적용합니다.

## 목록 화면 예제

[예제 → 작업 목록](http://127.0.0.1:6006/?path=/story/work-list--default)에서 샘플 데이터로 검색, 페이지 이동, 행 선택과 상세 조회, 등록, CSV 다운로드를 확인합니다. 등록 결과는 스토리 세션에만 저장됩니다.

| 컴포넌트 | 사용처 |
| --- | --- |
| QueryState | 로딩, 빈 목록, 검색 결과 없음, 오류와 재시도, 성공 콘텐츠 |
| FormField | 입력·선택 필드의 라벨, 필수 표시, 도움말, 오류 메시지 연결 |
| DescriptionList | 읽기 전용 상세 정보의 항목과 값 |
| TableToolbar | 조회·선택 건수, 다운로드·등록 버튼과 추가 액션 |

## 원본과 로컬 실행 범위

- `src/components/common/`과 `src/components/layout/`에 스토리에서 사용하는 컴포넌트가 있습니다. 원본 앱 없이 실행할 수 있도록 필요한 소스만 가져왔으며, 전체 앱의 탭 컨텍스트는 별도 모듈로 분리했습니다.
- 엑셀 일괄 업로드 스토리는 샘플 행을 표시합니다. 주소 검색 스토리의 우편번호 팝업은 Kakao 서비스를 사용합니다.
- 운영 데이터나 인증 흐름이 필요한 `CodeCheckbox`, `CodeRadio`, `CodeSelect`, `codeTab`, `ContractOrgSearchFilter`, `ContractSelect`, `OrgHierarchySelector`, `Image`, `ResumableFileUpload`는 로컬 카탈로그 범위에서 제외했습니다.
- Storybook 빌드와 브라우저 미리보기는 동작합니다. `npm run type-check`에는 가져온 원본 컴포넌트와 스토리의 기존 타입 오류가 남아 있습니다.

## 온라인 Storybook

GitHub Pages 배포 주소: https://hyejinkim0227.github.io/common-component/

`main` 브랜치에 푸시하면 GitHub Actions가 Storybook을 빌드해 GitHub Pages에 배포합니다. 저장소 Settings → Pages의 Source가 `GitHub Actions`로 설정되어 있어야 합니다.
