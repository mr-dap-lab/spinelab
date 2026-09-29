'use client';
import { Component, type ReactNode } from 'react';

// A client rendering error should leave recovery controls, not a blank page.
export default class AppErrorBoundary extends Component<{children: ReactNode}, {failed: boolean}> {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  componentDidCatch(error: Error) { console.error('SpineLab interface failed to render', error); }
  render() {
    if (!this.state.failed) return this.props.children;
    return <main className="browser-recovery" role="alert">
      <h1>SpineLab couldn’t open this view.</h1>
      <p>Reload to try again. On Safari, use version 16.4 or later with WebGL 2 available.</p>
      <button onClick={() => window.location.reload()}>Reload SpineLab</button>
    </main>;
  }
}
