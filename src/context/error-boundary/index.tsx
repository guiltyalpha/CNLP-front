import React, { ErrorInfo, ReactNode, Suspense } from "react";

import { LoggerService } from "@services";
import { ErrorBoundaryBlock } from "@components";

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
  errorText: string;
}

export class ErrorBoundary extends React.Component<
  ErrorBoundaryProps,
  ErrorBoundaryState
> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false, errorText: "" };
  }

  static getDerivedStateFromError(error: Error) {
    return { hasError: true, errorText: error.message };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    LoggerService.error(error, errorInfo);
  }

  render() {
    const { hasError, errorText } = this.state;
    const { children } = this.props;

    if (hasError) {
      return (
        <Suspense fallback="">
          <ErrorBoundaryBlock errorText={errorText} />
        </Suspense>
      );
    }

    return children;
  }
}
