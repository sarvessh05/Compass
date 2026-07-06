import React, { Component, ErrorInfo, ReactNode } from "react";

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
  error: Error | null;
  errorInfo: ErrorInfo | null;
}

export class ErrorBoundary extends Component<Props, State> {
  public state: State = {
    hasError: false,
    error: null,
    errorInfo: null,
  };

  public static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error, errorInfo: null };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    this.setState({
      error,
      errorInfo,
    });
    console.error("ErrorBoundary intercepted application crash:", error, errorInfo);
  }

  private handleReload = () => {
    window.location.reload();
  };

  private handleGoHome = () => {
    window.location.href = "/";
  };

  public render() {
    if (this.state.hasError) {
      return (
        <div className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-background px-6 py-12 text-foreground">
          {/* Faint blueprint grid background */}
          <div className="blueprint-grid pointer-events-none absolute inset-0" />
          <span className="corner-marker top-6 left-6 border-t border-l" />
          <span className="corner-marker top-6 right-6 border-t border-r" />
          <span className="corner-marker bottom-6 left-6 border-b border-l" />
          <span className="corner-marker bottom-6 right-6 border-b border-r" />

          <div className="z-10 w-full max-w-2xl rounded-xl border border-destructive/20 bg-card/95 p-8 shadow-xl backdrop-blur-sm">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-destructive/10 text-destructive text-lg font-bold">
                !
              </span>
              <div>
                <h1 className="text-xl font-bold tracking-tight text-foreground">
                  UI Rendering Exception Detected
                </h1>
                <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest mt-0.5">
                  Component Boundary Catch
                </p>
              </div>
            </div>

            <div className="mt-6 rounded-lg bg-secondary/80 border border-border p-4 font-mono text-xs text-foreground/90 overflow-x-auto">
              <p className="font-bold text-destructive">
                {this.state.error && this.state.error.toString()}
              </p>
              {this.state.errorInfo && (
                <pre className="mt-3 max-h-60 overflow-y-auto text-muted-foreground leading-relaxed whitespace-pre-wrap">
                  {this.state.errorInfo.componentStack}
                </pre>
              )}
            </div>

            <div className="mt-8 flex items-center justify-end gap-3 border-t border-dashed border-border pt-6">
              <button
                onClick={this.handleGoHome}
                className="inline-flex h-10 items-center justify-center rounded-lg border border-input bg-card px-4 text-sm font-medium hover:bg-secondary transition-colors cursor-pointer"
              >
                Return Home
              </button>
              <button
                onClick={this.handleReload}
                className="btn-physical inline-flex h-10 items-center justify-center rounded-lg bg-primary px-4 text-sm font-semibold text-primary-foreground cursor-pointer"
              >
                Reload Interface
              </button>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
