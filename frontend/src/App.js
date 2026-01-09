import { useNumberDecision } from './hooks/useNumberDecision';
import '@/App.css';

/**
 * Main Application Component
 * 
 * Purpose: Minimal algorithm demonstration app
 * Algorithm: N mod 12 → Decision mapping
 * UI: Centered card with input, button, and result display
 */
function App() {
  // Custom hook handles all business logic
  const { input, setInput, result, error, calculateDecision, reset } = useNumberDecision();

  /**
   * Handles form submission
   * Prevents default form behavior and triggers calculation
   */
  const handleSubmit = (e) => {
    e.preventDefault();
    calculateDecision();
  };

  /**
   * Handles input change
   * Only allows numeric input (prevents letters during typing)
   */
  const handleInputChange = (e) => {
    const value = e.target.value;
    // Allow empty string, minus sign, and numbers only
    if (value === '' || /^-?\d*$/.test(value)) {
      setInput(value);
    }
  };

  /**
   * Returns color classes based on decision result
   */
  const getResultColorClasses = () => {
    if (!result) return '';
    
    switch (result.color) {
      case 'green':
        return 'bg-green-500/20 text-green-400 border-green-500/30';
      case 'yellow':
        return 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30';
      case 'red':
        return 'bg-red-500/20 text-red-400 border-red-500/30';
      default:
        return '';
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4" data-testid="app-container">
      {/* Main Card */}
      <div className="card" data-testid="main-card">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-bold mb-3" data-testid="app-title">
            Number Decision
          </h1>
          <p className="text-gray-400 text-sm md:text-base" data-testid="app-description">
            Enter a number (1-100,000,000) to see the decision
          </p>
        </div>

        {/* Input Form */}
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <input
              type="text"
              value={input}
              onChange={handleInputChange}
              placeholder="Enter your number"
              className="input-field"
              data-testid="number-input"
              autoFocus
            />
            {error && (
              <p className="text-red-400 text-sm mt-2" data-testid="error-message">
                {error}
              </p>
            )}
          </div>

          <div className="flex gap-3">
            <button
              type="submit"
              className="btn-primary"
              data-testid="calculate-button"
            >
              Calculate
            </button>
            <button
              type="button"
              onClick={reset}
              className="btn-secondary"
              data-testid="reset-button"
            >
              Reset
            </button>
          </div>
        </form>

        {/* Result Display */}
        {result && (
          <div className="mt-8 space-y-4" data-testid="result-container">
            {/* Decision Card */}
            <div className={`result-card ${getResultColorClasses()}`} data-testid="decision-card">
              <div className="text-4xl md:text-5xl font-bold mb-2" data-testid="decision-text">
                {result.decision}
              </div>
              <div className="text-sm opacity-80" data-testid="calculation-info">
                {result.number} mod 12 = {result.remainder}
              </div>
            </div>

            {/* Algorithm Explanation */}
            <div className="text-xs text-gray-500 p-4 bg-gray-800/30 rounded-lg border border-gray-700" data-testid="algorithm-info">
              <strong>Algorithm:</strong> Remainder {result.remainder} maps to "{result.decision}"
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
