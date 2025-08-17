class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error('ErrorBoundary caught an error:', error, errorInfo.componentStack);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-gray-50">
          <div className="text-center">
            <h1 className="text-2xl font-bold text-gray-900 mb-4">Something went wrong</h1>
            <p className="text-gray-600 mb-4">We're sorry, but something unexpected happened.</p>
            <button
              onClick={() => window.location.reload()}
              className="btn btn-black"
            >
              Reload Page
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

function App() {
  try {
    const [showConfetti, setShowConfetti] = React.useState(true);
    
    React.useEffect(() => {
      // Start confetti on page load
      if (showConfetti) {
        setTimeout(() => setShowConfetti(false), 5000);
      }
    }, []);

    return (
      <div className="min-h-screen relative" data-name="app" data-file="app.js">
        {showConfetti && <ConfettiEffect />}
        
        {/* Background decorative elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-10 left-10 text-6xl opacity-20 floating">💖</div>
          <div className="absolute top-20 right-10 text-4xl opacity-30 floating" style={{animationDelay: '1s'}}>🎈</div>
          <div className="absolute bottom-20 left-20 text-5xl opacity-25 floating" style={{animationDelay: '2s'}}>🌸</div>
          <div className="absolute bottom-10 right-20 text-3xl opacity-35 floating" style={{animationDelay: '1.5s'}}>✨</div>
        </div>

        <div className="relative z-10">
          <MusicPlayer />
          <GreetingSection />
          <CakeGame />
        </div>
      </div>
    );
  } catch (error) {
    console.error('App component error:', error);
    return null;
  }
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <ErrorBoundary>
    <App />
  </ErrorBoundary>
);