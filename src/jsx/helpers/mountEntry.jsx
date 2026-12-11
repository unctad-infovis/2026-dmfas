import { createRoot } from 'react-dom/client';
import ErrorBoundary from '../components/ErrorBoundary.jsx';
import { readParameters } from './Parameters.js';

/** Renders an embed into its Drupal mount point, if present, inside the shared error boundary. */
export function mountEntry(id, render) {
  const container = document.getElementById(id);
  if (!container) return;
  // Several embeds can share one Drupal page: a per-root prefix keeps useId values unique across them.
  createRoot(container, { identifierPrefix: `${id}-` }).render(
    <ErrorBoundary>{render(readParameters(container), container)}</ErrorBoundary>
  );
}
