import { Component, type ErrorInfo, type ReactNode } from 'react';

import QueryState from '@/components/common/QueryState';

export type ErrorFallback =
  | ReactNode
  | ((error: Error, reset: () => void) => ReactNode);

export interface ErrorBoundaryProps {
  children: ReactNode;
  fallback?: ErrorFallback;
  onError?: (error: Error, errorInfo: ErrorInfo) => void;
  onReset?: () => void;
}

interface ErrorBoundaryState {
  error: Error | null;
}

/** 하위 컴포넌트의 렌더링 오류를 격리하고 오류 안내 UI를 표시합니다. */
export default class ErrorBoundary extends Component<
  ErrorBoundaryProps,
  ErrorBoundaryState
> {
  state: ErrorBoundaryState = { error: null };

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { error };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    this.props.onError?.(error, errorInfo);
  }

  private reset = () => {
    this.props.onReset?.();
    this.setState({ error: null });
  };

  render() {
    const { error } = this.state;
    const { children, fallback } = this.props;

    if (!error) return children;

    if (typeof fallback === 'function') {
      return fallback(error, this.reset);
    }

    if (fallback !== undefined) return fallback;

    return (
      <QueryState
        status='error'
        message='이 영역을 표시하지 못했습니다. 다시 시도해 주세요.'
        onRetry={this.reset}
      />
    );
  }
}
