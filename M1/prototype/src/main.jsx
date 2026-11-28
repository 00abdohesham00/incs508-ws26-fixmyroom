import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.jsx';
import './styles.css';

class AppErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { error: null };
  }

  static getDerivedStateFromError(error) {
    return { error };
  }

  componentDidCatch(error, info) {
    console.error('FixMyRoom prototype render error:', error, info.componentStack);
  }

  render() {
    if (this.state.error) {
      return (
        <main style={{ maxWidth: 760, margin: '48px auto', padding: 24, fontFamily: 'system-ui, sans-serif', color: '#24352c' }}>
          <h1>FixMyRoom could not display this screen</h1>
          <p>The application loaded, but React encountered an error while rendering.</p>
          <pre style={{ whiteSpace: 'pre-wrap', overflowWrap: 'anywhere', padding: 16, background: '#f5f6f4', borderRadius: 8 }}>{String(this.state.error?.stack || this.state.error)}</pre>
          <p>Open the browser developer console (F12) for the full diagnostic details.</p>
          <button onClick={() => window.location.reload()} style={{ padding: '10px 14px', border: 0, borderRadius: 6, background: '#176b52', color: 'white', cursor: 'pointer' }}>Reload prototype</button>
        </main>
      );
    }
    return this.props.children;
  }
}

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <AppErrorBoundary>
      <App />
    </AppErrorBoundary>
  </React.StrictMode>
);
