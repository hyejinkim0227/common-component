import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import styled, { keyframes, css } from 'styled-components';

// 공통 컴포넌트
import Text from '@/components/common/Text';
import IconClose from '@/components/icons/close';
import IconAlertBell from '@/components/icons/alertBell';
import Flex from '@/components/layout/containers/Flex';
import Button from '@/components/common/Button';
import TableForm, { Td } from '@/components/common/TableForm';
import sirenSound from '@/components/mp3/siren.mp3';

import {
  resolveNotificationListTarget,
  resolveNotificationNavigationTarget,
} from '@/utils/notificationTarget';
import {
  SENSOR_STATUS_LABEL,
  LOST_STATUS,
} from '@/components/charts/sensorStatus';
import './notificationTheme.css';

/**
 * 전체 화면 공통 긴급 알림 팝업 컴포넌트
 * 기존 긴급 알림 UI와 동일한 디자인 유지
 *
 * @param {boolean} isOpen - 모달 열림 상태
 * @param {function} handleClose - 모달 닫기 함수
 * @param {object} data - 모달에 표시할 데이터
 */
const NotificationPopup = ({
  isOpen,
  handleClose,
  data,
  onRead,
  playSound = true,
}: {
  isOpen: boolean;
  handleClose: () => void;
  data: Record<string, any>;
  onRead?: () => void | Promise<void>;
  playSound?: boolean;
}) => {
  const navigate = useNavigate();

  const detailTarget = resolveNotificationNavigationTarget({
    detailPageUrl: data?.detailPageUrl ?? null,
    type: data?.type ?? null,
    sensorType: data?.sensorType ?? null,
    alarmStatus: data?.alarmStatus ?? null,
    ntcnDt: data?.ntcnDt ?? null,
  });
  const listTargetUrl = resolveNotificationListTarget({
    listPageUrl: data?.listPageUrl ?? null,
  });

  const markReadThen = async (onComplete: () => void) => {
    try {
      await onRead?.();
    } catch (error) {
      console.error('알림 읽음 처리 실패:', error);
    } finally {
      onComplete();
    }
  };

  const handleCanonicalClose = () => {
    markReadThen(() => {
      handleClose();
      if (listTargetUrl) void navigate(listTargetUrl);
    });
  };

  const handleCanonicalComplete = () => {
    markReadThen(() => {
      handleClose();
      if (detailTarget?.state) {
        void navigate(detailTarget.pathname, { state: detailTarget.state });
      } else if (detailTarget) {
        void navigate(detailTarget.pathname);
      }
    });
  };

  const canonicalDate = data?.ntcnDt
    ? String(data.ntcnDt).replace('T', ' ').slice(0, 16)
    : '';

  const handleLegacyThresholdClose = () => {
    handleClose();
  };

  /**
   * 모달 열림/닫힘 효과 처리 (기존과 동일)
   */
  useEffect(() => {
    let audio = null;
    let playOnInteraction = null;

    if (isOpen) {
      document.body.style.overflow = 'hidden';

      if (playSound && data?.type === 'SOS') {
        audio = new Audio(sirenSound);
        audio.loop = true;
        audio.volume = 0.7;

        const playAudio = async () => {
          try {
            await audio.play();
          } catch {
            playOnInteraction = () => {
              document.removeEventListener('click', playOnInteraction);
              document.removeEventListener('keydown', playOnInteraction);
            };
            document.addEventListener('click', playOnInteraction);
            document.addEventListener('keydown', playOnInteraction);
          }
        };

        playAudio();
      }
    } else {
      document.body.style.overflow = 'unset';
    }

    return () => {
      document.body.style.overflow = 'unset';
      if (audio) {
        audio.pause();
        audio.currentTime = 0;
        audio = null;
      }
      if (playOnInteraction) {
        document.removeEventListener('click', playOnInteraction);
        document.removeEventListener('keydown', playOnInteraction);
      }
    };
  }, [isOpen, data?.type, playSound]);

  if (!isOpen) return null;

  // 센서 알람 (hadong-sensor: 가스/기울기/풍향풍속/체감온도)
  //
  // 전용 레이아웃을 쓴다. 몇 도인지·어느 항목이 걸렸는지·언제인지를 팝업에서 바로 읽어야
  // 심각도를 판단할 수 있다. 공통 레이아웃의 문장 한 줄로는 상세 화면까지 들어가야 알 수 있다.
  //
  // 공통(canonical) 분기보다 반드시 앞에 둔다. 뒤에 두면 이력 기반 알림은 전부
  // ntcnHstryNo 를 들고 오므로 공통 분기가 먼저 return 해 이 레이아웃에 닿지 않는다.
  if (data?.type === 'SENSOR_ALARM') {
    const SENSOR_ALARM_TYPE_LABEL: Record<string, string> = {
      GAS: '가스',
      TILT: '기울기',
      WIND: '풍향/풍속',
      APPARENT_TEMP: '체감온도',
      NOISE: '소음',
      DUST: '미세먼지',
    };

    // key 는 hadong-sensor AlarmDetector 가 보내는 measurement type 과 일치해야 한다
    // (기울기는 X/Y/Z/VIBRATE, 가스는 O2/CO/H2S/CH4/CO2, 풍향풍속은 WIND_*,
    // 소음은 NOISE, 미세먼지는 PM10/PM25 — PM2.5는 hadong-sensor가 보낼 때
    // measurement type 키에 '.'을 못 쓰므로 PM25로 보낸다).
    const SENSOR_MEASUREMENT_LABEL: Record<string, string> = {
      O2: '산소',
      CO: '일산화탄소',
      H2S: '황화수소',
      CH4: '메탄가스',
      CO2: '이산화탄소',
      X: 'X축 기울기',
      Y: 'Y축 기울기',
      Z: 'Z축 기울기',
      TILT_X: 'X축 기울기',
      TILT_Y: 'Y축 기울기',
      TILT_Z: 'Z축 기울기',
      WIND_SPEED: '풍속',
      WIND_DIRECTION: '풍향',
      WIND_GUST: '돌풍',
      TEMPERATURE: '온도',
      HUMIDITY: '습도',
      APPARENT_TEMP: '체감온도',
      FEELS_LIKE: '체감온도',
      NOISE: '소음',
      PM10: '미세먼지(PM10)',
      PM25: '초미세먼지(PM2.5)',
    };

    const SENSOR_MEASUREMENT_UNIT: Record<string, string> = {
      O2: '%',
      CO: 'ppm',
      H2S: 'ppm',
      CH4: '%LEL',
      CO2: 'ppm',
      X: '°',
      Y: '°',
      Z: '°',
      TILT_X: '°',
      TILT_Y: '°',
      TILT_Z: '°',
      WIND_SPEED: 'm/s',
      WIND_DIRECTION: '°',
      WIND_GUST: 'm/s',
      TEMPERATURE: '°C',
      HUMIDITY: '%',
      APPARENT_TEMP: '°C',
      FEELS_LIKE: '°C',
      NOISE: 'dB',
      PM10: 'µg/m³',
      PM25: 'µg/m³',
    };

    const alarmTypeLabel =
      SENSOR_ALARM_TYPE_LABEL[data?.sensorType] || data?.sensorType || '-';

    const isTilt = data?.sensorType === 'TILT';

    // 상태 코드를 화면 문구로. 예전에는 상태를 아예 표시하지 않아 LOST 알람이
    // "[기울기 이상감지] / - -" 로만 떠서 무슨 알람인지 알 수 없었다.
    const rawAlarmStatus = data?.alarmStatus ?? '';
    const isLostAlarm = rawAlarmStatus === LOST_STATUS;
    const alarmStatusLabel = isLostAlarm
      ? '연결이상'
      : (SENSOR_STATUS_LABEL[
          rawAlarmStatus as keyof typeof SENSOR_STATUS_LABEL
        ] ?? rawAlarmStatus);

    // 정상 항목과 기울기 센서의 진동 항목은 표시하지 않는다.
    const allMeasurements: Array<{
      type: string;
      value: number | string;
      status?: string;
    }> = Array.isArray(data?.measurements) ? data.measurements : [];
    const measurements = allMeasurements.filter(
      (item) =>
        !(isTilt && item.type === 'VIBRATE') &&
        ['WARN', 'ALRT', 'RISK'].includes(
          item.status ?? data?.alarmStatus ?? '',
        ),
    );

    const formatMeasurementValue = (
      value: number | string | null | undefined,
    ) => {
      if (value == null || value === '') return '-';
      const num = Number(value);
      return Number.isFinite(num) ? num.toFixed(1) : value;
    };

    // 이력 스냅샷의 발생 시각(ntcnDt). 구 실시간 페이로드의 occurredAt 과 같은 값이다.
    const formatOccurredAt = (raw?: string) => {
      if (!raw) return '-';
      const d = new Date(raw);
      if (Number.isNaN(d.getTime())) return raw;
      const p = (n: number) => String(n).padStart(2, '0');
      return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}  ${p(d.getHours())}:${p(d.getMinutes())}:${p(d.getSeconds())}`;
    };

    return (
      <SensorAlarmOverlay data-hadong-notification=''>
        <SensorAlarmBox>
          <SensorAlarmHeader>
            <Flex gap='14px'>
              <IconAlertBell
                width='44px'
                height='44px'
                color='var(--color-dash-white-100)'
              />
              <SensorAlarmTitle>경보</SensorAlarmTitle>
            </Flex>
            <CloseBtn aria-label='알림 닫기' onClick={handleCanonicalClose}>
              <IconClose
                color='var(--color-dash-white-100)'
                width='40px'
                height='40px'
              />
            </CloseBtn>
          </SensorAlarmHeader>

          <SensorAlarmContent>
            <SensorAlarmTypeText>
              [{alarmTypeLabel} {alarmStatusLabel || '이상감지'}]
            </SensorAlarmTypeText>

            <SensorAlarmInfoGroup>
              <SensorAlarmSiteLoc>
                <span>설치 위치</span>
                <span>
                  {data?.installLocationName || data?.sensorName || '-'}
                </span>
              </SensorAlarmSiteLoc>

              <SensorAlarmList $isTilt={isTilt}>
                {isLostAlarm ? (
                  <SensorAlarmLostText>연결이상</SensorAlarmLostText>
                ) : measurements.length > 0 ? (
                  measurements.map((item, idx) => (
                    <SensorAlarmRow
                      $isTilt={isTilt}
                      key={`${item.type || 'data'}-${idx}`}
                    >
                      <SensorAlarmLabelCell>
                        {SENSOR_MEASUREMENT_LABEL[item.type] || item.type}
                      </SensorAlarmLabelCell>
                      <SensorAlarmValueCell>
                        {formatMeasurementValue(item.value)}
                      </SensorAlarmValueCell>
                      <SensorAlarmUnitCell>
                        {SENSOR_MEASUREMENT_UNIT[item.type] || ''}
                      </SensorAlarmUnitCell>
                    </SensorAlarmRow>
                  ))
                ) : (
                  <SensorAlarmRow $isTilt={isTilt}>
                    <SensorAlarmLabelCell>-</SensorAlarmLabelCell>
                    <SensorAlarmValueCell>-</SensorAlarmValueCell>
                    <SensorAlarmUnitCell />
                  </SensorAlarmRow>
                )}
              </SensorAlarmList>
              <SensorAlarmDateTime>
                {formatOccurredAt(data?.ntcnDt)}
              </SensorAlarmDateTime>
            </SensorAlarmInfoGroup>
          </SensorAlarmContent>

          <SensorAlarmButtonContainer>
            <ModalButton onClick={handleCanonicalComplete} size='large'>
              상세보기
            </ModalButton>
          </SensorAlarmButtonContainer>
        </SensorAlarmBox>
      </SensorAlarmOverlay>
    );
  }

  if (data?.ntcnHstryNo != null) {
    return (
      <SosModalOverlay data-hadong-notification='' $type={data?.type}>
        <CanonicalModalBox>
          <Header $type={data?.type}>
            <Flex gap='14px'>
              <IconAlertBell
                width='44px'
                height='44px'
                color='var(--color-dash-white-100)'
              />
              <CanonicalTitle tag='h2'>{data?.title || '알림'}</CanonicalTitle>
            </Flex>
            <CloseBtn aria-label='알림 닫기' onClick={handleCanonicalClose}>
              <IconClose
                color='var(--color-dash-white-100)'
                width='40px'
                height='40px'
              />
            </CloseBtn>
          </Header>
          <CanonicalContent>
            <CanonicalMeta>
              <span>{data?.typeNm || data?.type || '알림'}</span>
              {canonicalDate && <time>{canonicalDate}</time>}
            </CanonicalMeta>
            <CanonicalBody>
              {data?.body || '알림 내용이 없습니다.'}
            </CanonicalBody>
            <ButtonContainer>
              <ModalButton onClick={handleCanonicalComplete} size='large'>
                {detailTarget ? '상세보기' : '확인'}
              </ModalButton>
            </ButtonContainer>
          </CanonicalContent>
        </CanonicalModalBox>
      </SosModalOverlay>
    );
  }

  // 센서 임계치 알람
  if (data?.type === 'SENSOR_THRESHOLD') {
    return (
      <SosModalOverlay data-hadong-notification='' $type='SOS'>
        <SosModalBox style={{ width: '500px', height: 'auto' }}>
          <Header $type='SOS'>
            <Title>센서 임계치 알람</Title>
            <CloseBtn onClick={handleLegacyThresholdClose}>
              <IconClose
                color='var(--color-dash-white-100)'
                width='40px'
                height='40px'
              />
            </CloseBtn>
          </Header>
          <ContentContainer style={{ height: 'auto' }}>
            <ContentMain>
              <TableContainer style={{ width: '100%' }}>
                <CustomTableForm>
                  <table>
                    <colgroup>
                      <col width='128px' />
                      <col width='auto' />
                    </colgroup>
                    <tbody>
                      <tr>
                        <th>센서명</th>
                        <Td>{data?.sensorNm}</Td>
                      </tr>
                      <tr>
                        <th>센서유형</th>
                        <Td>{data?.dataTypeNm}</Td>
                      </tr>
                      <tr>
                        <th>상태</th>
                        <Td>{data?.dataSttsNm}</Td>
                      </tr>
                      <tr>
                        <th>설치구역</th>
                        <Td>{data?.instlZoneNm}</Td>
                      </tr>
                      <tr>
                        <th>측정값</th>
                        <Td>
                          {data?.value != null
                            ? Number(data.value).toFixed(1)
                            : ''}{' '}
                          {data?.unit}
                        </Td>
                      </tr>
                    </tbody>
                  </table>
                </CustomTableForm>
              </TableContainer>
            </ContentMain>
            <ButtonContainer>
              <ModalButton onClick={handleLegacyThresholdClose} size='large'>
                확인
              </ModalButton>
            </ButtonContainer>
          </ContentContainer>
        </SosModalBox>
      </SosModalOverlay>
    );
  }

  return null;
};

/* ==================== Styled Components ==================== */

/**
 * 배경 깜빡임 애니메이션 (SOS 타입 전용)
 * 빨간색과 검은색 사이를 0.96초 주기로 반복
 */
const backgroundPulse = keyframes`
  0%, 49% {
    background: rgba(100, 0, 8, 0.75); /* 어두운 빨간색 */
  }
  50%, 100% {
    background: rgba(0, 0, 0, 0.7); /* 반투명 검은색 */
  }
`;

/**
 * 배경 깜빡임 애니메이션 (작업중지 타입 전용)
 * 어두운 주황색과 검은색 사이를 0.96초 주기로 반복
 */
const backgroundPulseOrange = keyframes`
  0%, 49% {
    background: rgba(78, 53, 0, 0.75); /* 어두운 주황색 */
  }
  50%, 100% {
    background: rgba(0, 0, 0, 0.7); /* 반투명 검은색 */
  }
`;

/**
 * 모달 오버레이 (배경)
 * - SOS 타입: 배경 깜빡임 애니메이션 (어두운 빨간색)
 * - StopWork 타입: 배경 깜빡임 애니메이션 (어두운 주황색)
 */
const SosModalOverlay = styled.div<{ $type?: string }>`
  position: fixed;
  inset: 0;
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1000;
  ${(props) =>
    props.$type === 'SOS'
      ? css`
          animation: ${backgroundPulse} 0.96s ease-in-out infinite;
        `
      : css`
          animation: ${backgroundPulseOrange} 0.96s ease-in-out infinite;
        `}
`;

/** 모달 박스 컨테이너 */
const SosModalBox = styled.div`
  width: 974px;
  height: 560px;
  border-radius: 4px;
  overflow: hidden;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.3);
  border-radius: 11.842px;
`;

const CanonicalModalBox = styled(SosModalBox)`
  width: min(680px, calc(100vw - 48px));
  height: auto;
`;

/**
 * 모달 헤더
 * - SOS 타입: 빨간색 배경 (var(--color-dash-red-200))
 * - StopWork 타입: 주황색 배경 (var(--color-warning))
 */
const Header = styled(Flex)<{ $type?: string }>`
  position: relative;
  width: 100%;
  height: 92px;
  background: ${(props) =>
    props.$type === 'SOS'
      ? 'var(--color-dash-red-200)'
      : 'var(--color-warning)'};
  padding: 0 32px;
  justify-content: center;
`;

/** 모달 제목 텍스트 */
const Title = styled(Text)`
  font-size: var(--font-size-xxxlarge);
  font-weight: 600;
  color: var(--color-dash-white-100);
  line-height: 1.3;
`;

const CanonicalTitle = styled(Title)`
  max-width: 520px;
  font-size: 28px;
  text-align: center;
`;

/** 닫기 버튼 */
const CloseBtn = styled.button`
  position: absolute;
  top: 50%;
  right: 32px;
  transform: translateY(-50%);
  background: none;
  border: none;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
`;

/** 모달 본문 컨테이너 */
const ContentContainer = styled.div`
  height: 470px;
  padding: 40px 32px 32px;
  display: flex;
  flex-direction: column;
  gap: 32px;
  background: var(--color-dash-white-100);
`;

const CanonicalContent = styled(ContentContainer)`
  height: auto;
  min-height: 300px;
  justify-content: space-between;
`;

const CanonicalMeta = styled.div`
  display: flex;
  justify-content: space-between;
  gap: 24px;
  color: var(--color-dash-gray-500);
  font-size: var(--font-size-medium);
`;

const CanonicalBody = styled.p`
  flex: 1;
  margin: 0;
  color: var(--color-dash-text);
  font-size: var(--font-size-large);
  line-height: 1.7;
  white-space: pre-wrap;
`;

/** 메인 콘텐츠 영역 (테이블 + 지도) */
const ContentMain = styled.div`
  display: flex;
  justify-content: space-between;
  gap: 16px;
  flex: 1;
`;

/** 근로자 정보 테이블 컨테이너 */
const TableContainer = styled.div`
  width: 449px;
`;

/** 커스텀 테이블 폼 스타일 */
const CustomTableForm = styled(TableForm)`
  border-top-color: var(--color-dash-gray-900) !important;
  border-bottom-color: var(--color-dash-gray-900) !important;

  table {
    td,
    th {
      padding: 13.5px 19px;
      line-height: 1.3;
      font-size: var(--font-size-medium);
      color: var(--color-dash-text) !important;
      background-color: var(--color-dash-white-100) !important;
      border-bottom-color: var(--color-dash-gray-800) !important;
    }

    th {
      background-color: var(--color-dash-gray-100) !important;

      + td {
        border-left-color: var(--color-dash-gray-800) !important;
      }
    }

    tr:first-of-type {
      border-bottom-color: var(--color-dash-gray-800) !important;
    }

    td > * {
      line-height: 1.3;
      font-size: var(--font-size-medium);
    }
  }
`;

/** 버튼 컨테이너 */
const ButtonContainer = styled(Flex)`
  justify-content: center;
`;

/** 확인/상세 버튼 */
const ModalButton = styled(Button)`
  width: 172px;
  height: 52px;
  background-color: var(--color-dash-white-100) !important;
  color: var(--color-dash-gray-900) !important;
  border-color: var(--color-dash-gray-900) !important;

  &:hover:not(:disabled) {
    background-color: var(--color-dash-white-200) !important;
  }
`;

const sensorAlarmPulse = keyframes`
  0%, 100% {
    background-color: rgba(30, 0, 0, 0.55);
    box-shadow: inset 0 0 80px rgba(255, 0, 0, 0.15);
  }
  50% {
    background-color: rgba(100, 0, 0, 0.72);
    box-shadow: inset 0 0 220px rgba(255, 40, 40, 0.55);
  }
`;

const SensorAlarmOverlay = styled.div`
  position: fixed;
  inset: 0;
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1000;
  animation: ${sensorAlarmPulse} 1.1s ease-in-out infinite;
`;

const SensorAlarmBox = styled.div`
  width: 720px;
  max-height: 90vh;
  height: auto;
  overflow: hidden;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.3);
  border-radius: 11.842px;
  display: flex;
  flex-direction: column;
  background: var(--color-dash-white-100);
`;

const SensorAlarmHeader = styled.div`
  position: relative;
  width: 100%;
  height: 92px;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0 32px;
  background: #ea2637;
`;

const SensorAlarmTitle = styled.span`
  font-size: 36px;
  font-weight: 600;
  color: var(--color-dash-white-100);
`;

const SensorAlarmContent = styled.div`
  padding: 28px 32px 24px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 20px;
  font-size: 18px;
  line-height: 1.2;
  overflow-y: auto;
  color: var(--color-dash-text);
`;

const SensorAlarmTypeText = styled.div`
  font-size: 28px;
  font-weight: 700;
  color: #ff574e;
  text-align: center;
  line-height: 1.2;
`;

const SensorAlarmInfoGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
  align-items: center;
  width: 100%;
`;

const SensorAlarmSiteLoc = styled.div`
  display: flex;
  gap: 24px;
  font-size: 18px;
`;

const SensorAlarmList = styled.div<{ $isTilt: boolean }>`
  width: ${({ $isTilt }) =>
    $isTilt ? 'min(100%, 440px)' : 'min(100%, 600px)'};
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  padding: 20px 24px;
  border-radius: 8px;
  background: var(--color-dash-white-200);

  > div {
    width: ${({ $isTilt }) => ($isTilt ? '100%' : 'min(100%, 460px)')};
    margin: 0 auto;
    justify-content: flex-start;
    line-height: 1.2;
  }
`;

const SensorAlarmRow = styled.div<{ $isTilt: boolean }>`
  display: grid;
  grid-template-columns: ${({ $isTilt }) =>
    $isTilt ? 'minmax(0, 1fr) auto auto' : '1fr 1fr 1fr'};
  align-items: center;
  column-gap: ${({ $isTilt }) => ($isTilt ? '8px' : '16px')};
  font-size: 28px;
  font-weight: 700;
  width: min(100%, 460px);
`;

const SensorAlarmLabelCell = styled.span`
  color: var(--color-dash-black-100, #121212);
  text-align: left;
  white-space: nowrap;
`;

const SensorAlarmValueCell = styled.span`
  color: #ff574e;
  text-align: right;
  white-space: nowrap;
`;

const SensorAlarmUnitCell = styled.span`
  color: #ff574e;
  text-align: left;
  white-space: nowrap;
`;

// 연결이상(LOST)은 측정값 자체가 없는 알람이라 표 대신 상태 한 줄만 보여준다.
const SensorAlarmLostText = styled.span`
  color: #ff574e;
  text-align: center;
  font-size: 28px;
  font-weight: 700;
  white-space: nowrap;
`;

const SensorAlarmDateTime = styled.span`
  font-size: 18px;
  color: var(--color-dash-black-100, #121212);
`;

const SensorAlarmButtonContainer = styled(Flex)`
  justify-content: center;
  padding: 0 32px 32px;
`;

export default NotificationPopup;
