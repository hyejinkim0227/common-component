import styled, { createGlobalStyle } from 'styled-components';

import constructionBg from '@/assets/login/login_construction.png';
import managementBg from '@/assets/login/login_management.png';
import Button from '@/components/common/Button';
import ScrollBox, {
  scrollBoxScrollbar,
} from '@/components/layout/containers/ScrollBox';

export const LoginPageScrollbar = createGlobalStyle`
  :root:has(body.sb-show-main [data-login-example]) {
    ${scrollBoxScrollbar}
  }
`;

export const LoginPage = styled.main<{
  $system: 'construction' | 'management';
}>`
  min-height: 100vh;
  min-height: 100svh;
  padding: clamp(16px, 2.1vw, 40px);
  background: var(--color-gray-120)
    url(${({ $system }) =>
      $system === 'management' ? managementBg : constructionBg})
    no-repeat left top / 100% auto;
  color: var(--color-font);

  :root[data-theme='dark'] & {
    background: var(--color-background);
  }

  @media (max-width: 900px) {
    background-image: none;
  }
`;

export const LoginColumn = styled.div`
  width: min(100%, 960px);
  margin-left: auto;
  margin-right: clamp(0px, calc((100vw - 1050px) * 0.22), 200px);

  @media (max-width: 1050px) {
    margin-inline: auto;
  }
`;

export const Cards = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  border-radius: 8px;
  background: var(--color-white);
  box-shadow: 4px 4px 16px rgba(14, 35, 58, 0.1);
  overflow: hidden;

  @media (max-width: 680px) {
    grid-template-columns: minmax(0, 1fr);
  }
`;

export const SystemSwitch = styled.div`
  grid-column: 1 / -1;
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
`;

export const SystemButton = styled.button`
  min-height: 48px;
  padding: 12px 6px;
  background: var(--color-gray-150);
  color: var(--color-font);
  font-size: var(--font-size);
  overflow-wrap: anywhere;

  :root[data-theme='dark'] &[aria-pressed='false'] {
    background: var(--color-gray-200);
  }

  &[aria-pressed='true'] {
    background: var(--color-white);
    color: var(--color-main-600);
    font-weight: 600;
  }

  &:hover {
    color: var(--color-main-600);
  }

  &:focus-visible {
    outline: 2px solid var(--color-primary);
    outline-offset: -3px;
  }
`;

export const Panel = styled.section<{ $projectList?: boolean }>`
  min-width: 0;
  padding: ${({ $projectList }) =>
    $projectList
      ? 'clamp(20px, 2.5vw, 40px)'
      : 'clamp(20px, 4vw, 64px) clamp(16px, 4vw, 64px) clamp(24px, 3vw, 48px)'};

  h1 {
    margin: 0 0 12px;
    font-size: var(--font-size-xlarge);
    font-weight: 700;
    text-align: center;
    line-height: 1.3;
  }

  > p {
    margin: 0 0 clamp(16px, 2vw, 32px);
    text-align: center;
    line-height: 1.6;
  }

  > p strong {
    color: var(--color-main-600);
    font-weight: 600;
  }
  > p[role='status'] {
    margin: 12px 0 0;
  }

  @media (max-width: 680px) {
    h1 {
      font-size: var(--font-size-title);
    }
    ${({ $projectList }) =>
      $projectList && 'border-top: 1px solid var(--color-border-table);'}
  }
`;

export const HiddenLabel = styled.span`
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
`;

export const LoginForm = styled.form`
  display: flex;
  flex-direction: column;
`;

export const FieldStack = styled.div`
  --login-input-height: 48px;
  display: grid;
  gap: 12px;
  margin: 20px 0;

  .MuiFormControl-root,
  .MuiOutlinedInput-root {
    min-height: var(--login-input-height);
  }

  .MuiOutlinedInput-input {
    font-size: var(--font-size-semiSmall);
  }
`;

export const PasswordToggle = styled.button`
  min-width: 44px;
  min-height: 44px;
  display: grid;
  place-items: center;

  &:focus-visible {
    outline: 2px solid var(--color-primary);
    outline-offset: -3px;
  }
`;

export const ErrorText = styled.p`
  margin: 6px 0 0;
  color: var(--color-font);
  font-weight: 600;
  line-height: 1.4;
`;

export const LoginButton = styled(Button)`
  margin-top: 24px;
  border-radius: 6px;
  min-height: 48px;

  span {
    font-size: var(--font-size-medium);
    font-weight: 700;
  }
`;

export const FooterLinks = styled.div`
  display: flex;
  justify-content: center;
  flex-wrap: wrap;
  gap: 0 14px;
  margin-top: 6px;

  button {
    min-height: 44px;
    color: var(--color-font);
    font-size: var(--font-size);
  }

  button:hover {
    text-decoration: underline;
  }
`;

export const ProjectScrollBox = styled(ScrollBox)`
  height: auto;
  ${scrollBoxScrollbar}

  @media (max-width: 680px) {
    max-height: none;
    overflow: visible;
  }
`;

export const Projects = styled.ul`
  margin: 0;
  padding: 0;
  list-style: none;
`;

export const Project = styled.li`
  display: grid;
  grid-template-columns: 14px minmax(0, 1fr);
  gap: 6px;
  padding: 18px 0;
  border-bottom: 1px solid var(--color-border-table);
  line-height: 1.5;
  overflow-wrap: anywhere;

  &:first-child {
    padding-top: 0;
  }
  &:last-child {
    border-bottom: 0;
    padding-bottom: 0;
  }
  p {
    margin: 2px 0 0;
  }
`;

export const Copyright = styled.footer`
  margin-top: clamp(18px, 2vw, 40px);
  color: var(--color-font);
  text-align: center;
  font-size: var(--font-size-small);
  line-height: 1.5;
`;
