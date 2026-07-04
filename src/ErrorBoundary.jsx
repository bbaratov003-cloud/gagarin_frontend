import { Component } from 'react';

class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    // Xatoni brauzer konsoliga chiqarib qo'yamiz, shunda uni tekshirish oson bo'ladi
    console.error('Kutilmagan xatolik:', error, errorInfo);
  }

  handleReload = () => {
    window.location.reload();
  };

  handleGoHome = () => {
    this.setState({ hasError: false, error: null });
    window.location.href = '/';
  };

  render() {
    if (this.state.hasError) {
      return (
        <div
          style={{
            minHeight: '100vh',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '16px',
            padding: '24px',
            textAlign: 'center',
            fontFamily: 'sans-serif',
            background: '#0f1115',
            color: '#fff',
          }}
        >
          <span style={{ fontSize: '48px' }}>⚠️</span>
          <h2 style={{ margin: 0 }}>Nimadir noto'g'ri ketdi</h2>
          <p style={{ opacity: 0.7, maxWidth: '420px' }}>
            Kutilmagan xatolik yuz berdi. Iltimos, sahifani qayta yuklang yoki bosh sahifaga qayting.
          </p>
          {this.state.error && (
            <pre
              style={{
                maxWidth: '90vw',
                overflow: 'auto',
                background: '#1c1f26',
                padding: '12px',
                borderRadius: '8px',
                fontSize: '12px',
                opacity: 0.8,
                textAlign: 'left',
              }}
            >
              {String(this.state.error?.message || this.state.error)}
            </pre>
          )}
          <div style={{ display: 'flex', gap: '10px' }}>
            <button
              onClick={this.handleReload}
              style={{ padding: '10px 20px', borderRadius: '8px', border: 'none', background: '#4a9eff', color: '#fff', cursor: 'pointer', fontWeight: 'bold' }}
            >
              🔄 Qayta yuklash
            </button>
            <button
              onClick={this.handleGoHome}
              style={{ padding: '10px 20px', borderRadius: '8px', border: '1px solid #4a9eff', background: 'transparent', color: '#4a9eff', cursor: 'pointer', fontWeight: 'bold' }}
            >
              🏠 Bosh sahifa
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
