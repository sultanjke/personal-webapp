import 'react';

declare module 'react' {
    interface CSSProperties {
        [key: `--${string}`]: string | number
    }
    // React 19 (bundled with Next) supports it; this project's @types/react 18.0 predates it
    interface ImgHTMLAttributes<T> {
        fetchPriority?: 'high' | 'low' | 'auto'
    }
}
