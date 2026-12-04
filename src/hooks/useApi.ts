import { api } from '@/api/axios.client';
import { useTabDraft } from '@/components/layout/navigation/PageTab/draftContext';
import { UseApiReturn } from '@/types/api';
import { stringToHash } from '@/utils/string';
import { useMutation, useQuery } from '@tanstack/react-query';
import { useCallback, useEffect, useRef } from 'react';

export const METHOD = {
  GET: 'GET',
  POST: 'POST',
  PUT: 'PUT',
  DELETE: 'DELETE',
  OPTIONS: 'OPTIONS',
};

/**
 * 다양한 API 엔드포인트와 상호작용하기 위한 다목적 API 훅 함수입니다.
 * API 호출을 추상화하고 다양한 설정을 지원하며 데이터 조회, 변경 및 재요청 로직을 단순화합니다.
 *
 * @function
 * @param {...any} args - API 호출을 설정하는 매개변수:
 *        - 단일 객체 매개변수:
 *            - `method` (string): HTTP 메서드 (GET, POST 등)
 *            - `url` (string): API 엔드포인트 URL
 *            - `data` (object): 요청 본문에 포함될 데이터 (해당되는 경우)
 *            - `options` (object): 요청에 대한 추가 옵션이나 설정
 *            - `onSuccess` (function): API 응답 성공 시 실행될 콜백 함수
 *            - `onError` (function): API 오류 발생 시 실행될 콜백 함수
 *        - 다중 매개변수:
 *            - 4개 이하: `useApiNoKey`로 처리
 *            - 5~6개: `useApiAll`로 처리
 * @returns {object} 훅에서 반환하는 응답 관련 속성들:
 *            - `data`: API 응답 데이터
 *            - `isLoading`: 요청 진행 중 여부
 *            - `isFetching`: 데이터 가져오기 진행 중 여부
 *            - `isSuccess`: API 호출 성공 여부
 *            - `isError`: 오류 발생 여부
 *            - `isRefetching`: 데이터 재요청 진행 중 여부
 *            - `isStale`: 데이터 갱신 필요 여부
 *            - `isPaused`: API 호출 일시 중지 여부
 *            - `error`: 발생한 오류 상세 정보
 *            - `refetch`: 수동으로 데이터를 다시 요청하는 함수
 * @throws 인식할 수 없는 매개변수가 전달되면 콘솔에 오류를 출력합니다
 *
 * @example
 * // 단일 객체 매개변수 사용
 * ```
 * const { data, isLoading } = useApi({
 *   method: 'GET',
 *   url: '/api/users',
 *   onSuccess: (data) => console.log(data)
 * });
 * ```
 *
 * // 다중 매개변수 사용
 * ```
 * const { data, refetch } = useApi(
 *   'GET',
 *   '/api/posts',
 *   { param: { page: 1 } },
 *   { query: { gcTime: 5000 } }
 * );
 * ```
 */
export const useApi = <TData = any>(...args: any[]): UseApiReturn<TData> => {
  if (args.length === 1) {
    const { method, url, data, options, onSuccess, onError, key } = args[0];
    return useApiAll(
      method,
      url,
      data,
      options,
      key || stringToHash(url + JSON.stringify(data)),
      onSuccess,
      onError,
    );
  } else if (args.length <= 4) {
    return useApiNoKey(...(args as [string, string, any?, any?]));
  } else if (args.length <= 6) {
    return useApiAll(
      ...(args as [
        string,
        string,
        any?,
        any?,
        string?,
        ((data?: any) => void)?,
      ]),
    );
  } else {
    console.error('useApi: Other case', args);
  }

  return undefined as any;
};

/**
 * @example
 * // 기본 호출 예시
 * ```
 * const { data, isLoading } = useApiNoKey(
 *   'GET',
 *   '/api/users',
 *   { param: { page: 1 } },
 *   { query: { gcTime: 5000 } }
 * );
 * ```
 */
const useApiNoKey = (
  method: string,
  url: string,
  params?: any,
  options?: any,
) => {
  return useApi(
    method,
    url,
    params,
    options,
    stringToHash(url + JSON.stringify(params)),
  );
};

/**
 * @example
 * // GET 요청 예시
 * ```
 * const { data, isLoading } = useApiAll(
 *   'GET',
 *   '/api/users',
 *   { param: { page: 1 }, header: { 'Custom-Header': 'value' } },
 *   { axios: { timeout: 5000 }, query: { gcTime: 10000 } },
 *   'users-list',
 *   (data) => console.log('Success:', data),
 *   (error) => console.error('Error:', error)
 * );
 * ```
 *
 * // POST 요청 예시
 * ```
 * const mutation = useApiAll(
 *   'POST',
 *   '/api/users',
 *   { body: { name: 'John', email: 'john@example.com' } },
 *   { axios: { timeout: 3000 } },
 *   'create-user',
 *   (data) => console.log('Created:', data),
 *   (error) => console.error('Failed:', error)
 * );
 * ```
 *
 * // mutation 실행
 * ```
 * mutation.mutate({ name: 'Jane', email: 'jane@example.com' });
 * ```
 */
const DEFAULT_PARAMS = { header: {}, param: {}, body: {} };
const DEFAULT_OPTIONS = { axios: {}, query: {} };
const useApiAll = (
  method: string,
  url: string,
  params: any = DEFAULT_PARAMS,
  options: any = DEFAULT_OPTIONS,
  key?: string,
  onSuccess: (data?: any) => void = () => {},
  onError: (error?: any) => void = () => {},
): any => {
  const tabContext = useTabDraft();
  const isActive = tabContext?.isActive ?? true;
  const isGetMethod = method === 'GET';
  const tabMeta = {
    isPageTab: Boolean(tabContext),
    isActive,
    tabId: tabContext?.tabId,
  };
  const legacyCacheOption = 'cache' + 'Time';
  const rawQueryOptions = options?.query ?? {};
  const {
    enabled: callerQueryEnabled = true,
    applyResponseReturn,
    onSuccess: _queryOnSuccess,
    onError: _queryOnError,
    onSettled: _queryOnSettled,
    [legacyCacheOption]: legacyGcTime,
    ...queryOptions
  } = rawQueryOptions;
  void _queryOnSuccess;
  void _queryOnError;
  void _queryOnSettled;
  const sanitizedQueryOptions = {
    ...queryOptions,
    ...(legacyGcTime !== undefined && queryOptions.gcTime === undefined
      ? { gcTime: legacyGcTime }
      : {}),
  };
  const pendingRefetchRef = useRef<{
    options?: any;
    resolve: (value: any) => void;
  } | null>(null);
  const queryRef = useRef<any>(null);
  const queryCallbackRef = useRef({ onSuccess, onError });
  const lastQueryCallbackRef = useRef({
    dataUpdatedAt: 0,
    errorUpdatedAt: 0,
  });

  useEffect(() => {
    queryCallbackRef.current = { onSuccess, onError };
  }, [onSuccess, onError]);

  const query = useQuery({
    queryKey: [key],
    queryFn: async () => {
      // eslint-disable-next-line no-useless-catch
      try {
        const response = await api.get(url, {
          applyRefreshToken: true,
          applyClientError: true,
          tabMeta,
          params: params.param,
          headers: params.header,
          ...options.axios,
        });

        if (applyResponseReturn) {
          return response;
        }
        return response.data;
      } catch (error) {
        throw error;
      }
    },
    gcTime: 0,
    staleTime: 0,
    refetchOnWindowFocus: false,
    retry: (failureCount, error: any) => {
      if (!error?.response) {
        return false;
      }

      const httpCode = error.response.status;
      if (httpCode < 500) {
        return false;
      }

      return failureCount < 3;
    },
    ...sanitizedQueryOptions,
    enabled: isGetMethod && callerQueryEnabled && isActive,
  });
  queryRef.current = query;
  const queryErrorUpdatedAt = (query as any).errorUpdatedAt ?? 0;

  useEffect(() => {
    if (!isGetMethod || !isActive) return;

    if (
      query.isSuccess &&
      query.dataUpdatedAt &&
      query.dataUpdatedAt !== lastQueryCallbackRef.current.dataUpdatedAt
    ) {
      lastQueryCallbackRef.current.dataUpdatedAt = query.dataUpdatedAt;
      queryCallbackRef.current.onSuccess?.(query.data);
    }
  }, [isGetMethod, isActive, query.isSuccess, query.dataUpdatedAt, query.data]);

  useEffect(() => {
    if (!isGetMethod || !isActive) return;

    if (
      query.isError &&
      queryErrorUpdatedAt &&
      queryErrorUpdatedAt !== lastQueryCallbackRef.current.errorUpdatedAt
    ) {
      lastQueryCallbackRef.current.errorUpdatedAt = queryErrorUpdatedAt;
      queryCallbackRef.current.onError?.(query.error);
    }
  }, [isGetMethod, isActive, query.isError, queryErrorUpdatedAt, query.error]);

  useEffect(() => {
    if (!isGetMethod || !isActive || !pendingRefetchRef.current) return;

    const pending = pendingRefetchRef.current;
    pendingRefetchRef.current = null;

    query
      .refetch(pending.options)
      .then((replayResult: any) => {
        pending.resolve(replayResult);
      })
      .catch((error: any) => {
        pending.resolve({
          ...queryRef.current,
          data: queryRef.current?.data ?? query.data ?? { data: undefined },
          error,
        });
      });
  }, [isGetMethod, isActive, query.refetch]);

  const guardedRefetch = useCallback(
    (refetchOptions?: any) => {
      if (isActive) {
        return query.refetch(refetchOptions);
      }

      return new Promise((resolve) => {
        if (pendingRefetchRef.current) {
          pendingRefetchRef.current.resolve({
            ...queryRef.current,
            data: queryRef.current?.data ?? query.data ?? { data: undefined },
          });
        }

        pendingRefetchRef.current = {
          options: refetchOptions,
          resolve,
        };
      });
    },
    [isActive, query.refetch],
  );

  const mutation = useMutation({
    mutationFn: async (mutationData: any) => {
      // eslint-disable-next-line no-useless-catch
      try {
        const { data } = await api.request({
          method,
          url,
          data: mutationData || params.body,
          applyRefreshToken: true,
          applyClientError: true,
          tabMeta,
          params: params.param,
          headers: params.header,
          ...options.axios,
        });

        return data;
      } catch (error) {
        throw error;
      }
    },
    onSuccess: (data) => {
      if (onSuccess) onSuccess(data);
    },
    onError: (error) => {
      if (onError) onError(error);
    },
    ...options.query,
  });

  if (isGetMethod) {
    return {
      ...query,
      refetch: guardedRefetch,
      body: (query.data as any)?.data,
    };
  }

  // D-07: mutation branch runtime behavior remains unchanged by tab guards.
  return mutation;
};
