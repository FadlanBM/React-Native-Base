import { Component, type ErrorInfo, type ReactNode } from 'react';
import { Pressable, Text, View } from 'react-native';

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

type ErrorBoundaryProps = {
  children: ReactNode;
  fallback?: ReactNode;
  onError?: (error: Error, errorInfo: ErrorInfo) => void;
};

type ErrorBoundaryState = {
  hasError: boolean;
  error: Error | null;
};

// ---------------------------------------------------------------------------
// DefaultFallback — UI yang ditampilkan saat terjadi error
// ---------------------------------------------------------------------------

function DefaultFallback({
  error,
  onReset,
}: {
  error: Error | null;
  onReset: () => void;
}) {
  return (
    <View className="flex-1 items-center justify-center gap-6 bg-white px-6 dark:bg-slate-950">
      <Text className="text-5xl">⚠️</Text>

      <View className="gap-2">
        <Text className="text-center text-xl font-bold text-slate-900 dark:text-white">
          Terjadi kesalahan
        </Text>
        <Text className="text-center text-base leading-6 text-slate-500 dark:text-slate-400">
          Aplikasi mengalami kendala teknis.{'\n'}Silakan coba muat ulang.
        </Text>
      </View>

      {error?.message && (
        <View className="rounded-xl bg-rose-50 px-4 py-3 dark:bg-rose-950/30">
          <Text className="text-sm text-rose-600 dark:text-rose-400">
            {error.message}
          </Text>
        </View>
      )}

      <Pressable
        accessibilityLabel="Muat ulang halaman"
        accessibilityRole="button"
        className="rounded-xl px-8 py-3.5"
        onPress={onReset}
        style={{ backgroundColor: '#8b5cf6' }}
      >
        <Text className="text-base font-semibold text-white">Muat ulang</Text>
      </Pressable>
    </View>
  );
}

// ---------------------------------------------------------------------------
// ErrorBoundary — class component (React requirement)
// ---------------------------------------------------------------------------

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    // Kirim ke logging service (Sentry, Firebase Crashlytics, dll)
    console.error('[ErrorBoundary] Uncaught error:', error, errorInfo);
    this.props.onError?.(error, errorInfo);
  }

  handleReset = () => {
    this.setState({ hasError: false, error: null });
  };

  render() {
    if (this.state.hasError) {
      if (this.props.fallback) {
        return this.props.fallback;
      }

      return (
        <DefaultFallback
          error={this.state.error}
          onReset={this.handleReset}
        />
      );
    }

    return this.props.children;
  }
}
