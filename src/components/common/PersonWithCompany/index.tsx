import styled from 'styled-components';

/**
 * 목록 셀에서 사람을 '이름 + (회사)' 2줄로 표기하는 컴포넌트.
 * 안전장비 불출현황의 '수령자' 표기를 기준으로 공통화했다.
 *
 * - 회사명이 없으면 빈 괄호를 만들지 않고 이름만 한 줄로 낸다.
 * - 이름까지 없으면 목록 빈 값 규칙에 따라 '-' 를 낸다.
 * - 각 줄은 셀 폭을 넘으면 잘린다(전체 값은 title 로 확인).
 *
 * @param {string} name - 사람 이름
 * @param {string} company - 그 사람이 속한 회사명 (없으면 생략)
 */
const PersonWithCompany = ({
  name,
  company,
}: {
  name?: string;
  company?: string;
}) => {
  if (!name) {
    return <>-</>;
  }

  if (!company) {
    return <Line title={name}>{name}</Line>;
  }

  return (
    <MultiLineText title={`${name} (${company})`}>
      <Line>{name}</Line>
      <Line>({company})</Line>
    </MultiLineText>
  );
};

export default PersonWithCompany;

/*
  TableList 는 render 가 있는 열을 <Text ellipsis> 로 감싸지 않으므로
  이 컴포넌트가 스스로 셀 안에 갇혀야 한다. table-layout:fixed 라
  넘치는 내용은 잘리지 않고 옆 열 위로 흘러나온다.

  '(한국중부발전(주))' 처럼 공백 없는 회사명은 줄바꿈으로 접을 수도 없어
  (word-break:keep-all) 줄 단위로 잘라낸다. IoT 센서 목록처럼 도면과 2단으로
  놓여 테이블이 절반 폭인 화면에서는 어떤 열 너비를 줘도 한 줄에 못 들어간다.
*/
const MultiLineText = styled.span`
  display: block;
  max-width: 100%;
  line-height: 1.45;
`;

const Line = styled.span`
  display: block;
  max-width: 100%;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`;
