import { useId, useRef, useState, type FormEvent } from 'react';

import Checkbox from '@/components/common/Checkbox';
import CustomSelect from '@/components/common/CustomSelect';
import { Radio, RadioGroup } from '@/components/common/Radio';
import TypeInput from '@/components/common/TypeInput';
import PasswordIcon from '@/components/icons/password';
import IconSubtract from '@/components/icons/subtract';
import { constructionProjects, managementProjects } from './projects';
import {
  Cards,
  Copyright,
  ErrorText,
  FieldStack,
  FooterLinks,
  HiddenLabel,
  LoginButton,
  LoginColumn,
  LoginForm,
  LoginPage,
  LoginPageScrollbar,
  Panel,
  PasswordToggle,
  Project,
  Projects,
  ProjectScrollBox,
  SystemButton,
  SystemSwitch,
} from './loginStyles';

const systems = {
  construction: {
    title: '건설안전관리시스템',
    emphasis: '건설현장 현황관리 위험성평가 안전데이터를 관리',
    description: '하여 재해를 예방하는 스마트안전관리 시스템',
    projects: constructionProjects,
    departments: [
      { value: 'site', label: '현장안전팀' },
      { value: 'construction', label: '건설관리팀' },
    ],
  },
  management: {
    title: '안전경영관리시스템',
    emphasis: '도급사업 전 과정의 안전경영 프로세스를 관리하고',
    description: ' 중대재해처벌법 이행을 지원하는 안전경영관리시스템',
    projects: managementProjects,
    departments: [
      { value: 'planning', label: '안전기획팀' },
      { value: 'management', label: '안전경영팀' },
    ],
  },
};

type System = keyof typeof systems;
type Account = 'general' | 'employee';
type FormErrors = { account?: string; password?: string };

interface ResponsiveLoginProps {
  initialSystem?: System;
  initialAccount?: Account;
  result?: 'success' | 'error';
}

export default function ResponsiveLogin({
  initialSystem = 'construction',
  initialAccount = 'general',
  result = 'success',
}: ResponsiveLoginProps) {
  const [system, setSystem] = useState(initialSystem);
  const [account, setAccount] = useState(initialAccount);
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [remember, setRemember] = useState(false);
  const [errors, setErrors] = useState<FormErrors>({});
  const [notice, setNotice] = useState('');
  const savedIds = useRef(new Map<string, string>());
  const id = useId();
  const info = systems[system];
  const isEmployee = account === 'employee';
  const accountLabel = isEmployee ? '부서' : '아이디';

  function selectLogin(nextSystem: System, nextAccount: Account) {
    if (nextSystem === system && nextAccount === account) return;
    const saved = savedIds.current.get(`${nextSystem}/${nextAccount}`);
    setSystem(nextSystem);
    setAccount(nextAccount);
    setIdentifier(saved ?? '');
    setRemember(Boolean(saved));
    setPassword('');
    setShowPassword(false);
    setErrors({});
    setNotice('');
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const accountValue = identifier.trim();
    const nextErrors = {
      account: accountValue
        ? undefined
        : isEmployee
          ? '부서를 선택해 주세요.'
          : '아이디를 입력해 주세요.',
      password: password ? undefined : '비밀번호를 입력해 주세요.',
    };
    setNotice('');
    if (nextErrors.account || nextErrors.password) {
      setErrors(nextErrors);
      document
        .getElementById(`${id}-${nextErrors.account ? 'account' : 'password'}`)
        ?.focus();
      return;
    }
    if (result === 'error') {
      setErrors({ password: '로그인 정보를 다시 확인해 주세요.' });
      document.getElementById(`${id}-password`)?.focus();
      return;
    }
    if (remember) savedIds.current.set(`${system}/${account}`, accountValue);
    else savedIds.current.delete(`${system}/${account}`);
    setPassword('');
    setShowPassword(false);
    setErrors({});
    setNotice('예제 로그인에 성공했습니다.');
  }

  function changeIdentifier(value: string) {
    setIdentifier(value);
    setErrors((current) => ({ ...current, account: undefined }));
    setNotice('');
  }

  const accountProps = {
    id: `${id}-account`,
    'aria-labelledby': `${id}-account-label`,
    'aria-describedby': errors.account ? `${id}-account-error` : undefined,
    'aria-required': true,
    'aria-invalid': Boolean(errors.account),
  };

  return (
    <LoginPage $system={system} data-login-example=''>
      <LoginPageScrollbar />
      <LoginColumn>
        <Cards>
          <SystemSwitch role='group' aria-label='로그인 시스템'>
            {Object.entries(systems).map(([value, { title }]) => (
              <SystemButton
                key={value}
                type='button'
                aria-pressed={system === value}
                onClick={() => selectLogin(value as System, account)}
              >
                {title}
              </SystemButton>
            ))}
          </SystemSwitch>
          <Panel aria-labelledby={`${id}-login-title`}>
            <h1 id={`${id}-login-title`}>{info.title}</h1>
            <p>
              <strong>{info.emphasis}</strong>
              {info.description}
            </p>
            <HiddenLabel id={`${id}-account-type`}>사용자 유형</HiddenLabel>
            <RadioGroup
              aria-labelledby={`${id}-account-type`}
              selectedValue={account}
              onChange={(value) =>
                selectLogin(
                  system,
                  value === 'employee' ? 'employee' : 'general',
                )
              }
            >
              <Radio value='general'>일반</Radio>
              <Radio value='employee'>임직원</Radio>
            </RadioGroup>
            <LoginForm onSubmit={submit} aria-label='로그인'>
              <FieldStack>
                <div>
                  {isEmployee ? (
                    <>
                      <HiddenLabel id={`${id}-account-label`}>
                        {accountLabel}
                      </HiddenLabel>
                      <CustomSelect
                        {...accountProps}
                        type='autocomplete'
                        size='auto'
                        placeholder='부서를 선택해 주세요.'
                        options={info.departments}
                        selectedValue={identifier}
                        error={Boolean(errors.account)}
                        onChange={(value) => changeIdentifier(String(value))}
                      />
                    </>
                  ) : (
                    <>
                      <HiddenLabel
                        as='label'
                        htmlFor={accountProps.id}
                        id={`${id}-account-label`}
                      >
                        {accountLabel}
                      </HiddenLabel>
                      <TypeInput
                        {...accountProps}
                        autoComplete='off'
                        placeholder='아이디를 입력해 주세요.'
                        maxLength={200}
                        size='auto'
                        error={Boolean(errors.account)}
                        value={identifier}
                        onChange={(value) => changeIdentifier(value ?? '')}
                      />
                    </>
                  )}
                  {errors.account && (
                    <ErrorText id={`${id}-account-error`} role='alert'>
                      {errors.account}
                    </ErrorText>
                  )}
                </div>
                <div>
                  <HiddenLabel
                    as='label'
                    htmlFor={`${id}-password`}
                    id={`${id}-password-label`}
                  >
                    비밀번호
                  </HiddenLabel>
                  <TypeInput
                    id={`${id}-password`}
                    aria-labelledby={`${id}-password-label`}
                    aria-describedby={
                      errors.password ? `${id}-password-error` : undefined
                    }
                    aria-required
                    aria-invalid={Boolean(errors.password)}
                    autoComplete='off'
                    placeholder='비밀번호를 입력해 주세요.'
                    type={showPassword ? 'text' : 'password'}
                    endAddon={
                      <PasswordToggle
                        type='button'
                        aria-label='비밀번호 보기'
                        aria-pressed={showPassword}
                        onClick={() => setShowPassword((current) => !current)}
                      >
                        <PasswordIcon
                          color='var(--color-gray-500)'
                          state={showPassword ? 'show' : 'default'}
                        />
                      </PasswordToggle>
                    }
                    maxLength={50}
                    size='auto'
                    value={password}
                    error={Boolean(errors.password)}
                    onChange={(value) => {
                      setPassword(value ?? '');
                      setErrors((current) => ({
                        ...current,
                        password: undefined,
                      }));
                      setNotice('');
                    }}
                  />
                  {errors.password && (
                    <ErrorText id={`${id}-password-error`} role='alert'>
                      {errors.password}
                    </ErrorText>
                  )}
                </div>
              </FieldStack>
              <Checkbox
                checked={remember}
                onChange={(checked) => setRemember(checked)}
                label='아이디 저장'
              />
              <LoginButton
                htmlType='submit'
                size='large'
                type='primary'
                fullWidth
              >
                로그인
              </LoginButton>
            </LoginForm>
            {!isEmployee && (
              <FooterLinks>
                <button
                  type='button'
                  onClick={() =>
                    setNotice(
                      '아이디 찾기는 운영 시스템에서 이용할 수 있습니다.',
                    )
                  }
                >
                  아이디 찾기
                </button>
                <button
                  type='button'
                  onClick={() =>
                    setNotice(
                      '비밀번호 찾기는 운영 시스템에서 이용할 수 있습니다.',
                    )
                  }
                >
                  비밀번호 찾기
                </button>
              </FooterLinks>
            )}
            {notice && <p role='status'>{notice}</p>}
          </Panel>
          <Panel $projectList aria-labelledby={`${id}-projects`}>
            <HiddenLabel as='h2' id={`${id}-projects`}>
              사업 목록
            </HiddenLabel>
            <ProjectScrollBox height='410px' showScroll>
              <Projects>
                {info.projects.map(({ name, location }) => (
                  <Project key={name}>
                    <IconSubtract />
                    <div>
                      <strong>{name}</strong>
                      <p>{location}</p>
                    </div>
                  </Project>
                ))}
              </Projects>
            </ProjectScrollBox>
          </Panel>
        </Cards>
        <Copyright>
          ©GYEONGGI HOUSING &amp; URBAN DEVELOPMENT CORPORATION All Rights
          Reserved
        </Copyright>
      </LoginColumn>
    </LoginPage>
  );
}
