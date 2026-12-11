import { Component } from 'react';

/** Shows a reload prompt instead of a blank embed, and logs the failure for diagnosis. */
export default class ErrorBoundary extends Component {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  componentDidCatch(error, info) {
    console.error('[2026-dmfas] Render failed', error, info?.componentStack);
  }
  render() {
    if (!this.state.failed) return this.props.children;
    return (
      <div role="alert">
        <p>{this.props.message || 'DMFAS could not load. Please reload the page.'}</p>
        <button type="button" onClick={this.props.onRetry || (() => location.reload())}>
          {this.props.onRetry ? 'Try again' : 'Reload page'}
        </button>
      </div>
    );
  }
}
