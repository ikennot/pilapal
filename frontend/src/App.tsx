import { useState } from 'react';
import { resolveQueue } from './api';
import type { QueueResolverResponse } from './api';
import ResponseCards from './components/ResponseCards';
import './App.css';

const EXAMPLE_CHIPS = [
  { label: '🏫 School Registrar', value: 'Mahaba ang pila sa registrar. Kailangan ko ng COR pero may klase ako ng 1PM. Hindi ko alam kung nasa tamang pila ba ako.' },
  { label: '🏛️ Government Office', value: 'Pumunta ako sa NBI para mag-renew. Maraming tao. Hindi ko alam kung may cutoff na. Nakapag-schedule na ako online pero wala namang sinasabi sa counter.' },
  { label: '🏥 Clinic', value: 'Naka-pila ako sa OPD ng hospital. Priority number ko ay 47 pero para ata priority lane muna sila. May sakit na rin ako habang naghihintay.' },
  { label: '🍽️ Canteen', value: 'Mahabang pila sa canteen. 30 minutes na lang break ko. Hindi ko alam kung abot pa ako bago maubos ang ulam.' },
  { label: '💰 Cashier', value: 'Cash only daw ang cashier. Wala akong cash, GCash lang. Malayo pa ang ATM. Kailangan ko bayaran ang tuition ngayon kundi magka-late payment fee.' },
];

const DEMO_INPUT =
  'Nandito ako sa Registrar ng school. Kailangan ko ng COR para sa scholarship application ko ngayong hapon. Sobrang haba ng pila — around 40 people pa sa harap ko. May klase ako ng 1PM at 3PM pa. Hindi ko alam kung may cutoff na sila o may priority lane para sa graduating students.';

export default function App() {
  const [situation, setSituation] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<QueueResolverResponse | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleResolve = async () => {
    if (!situation.trim()) return;
    setLoading(true);
    setError(null);
    setResult(null);
    try {
      const data = await resolveQueue(situation);
      setResult(data);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'May error. Subukan ulit.');
    } finally {
      setLoading(false);
    }
  };

  const handleDemo = () => {
    setSituation(DEMO_INPUT);
    setResult(null);
    setError(null);
  };

  const handleChip = (value: string) => {
    setSituation(value);
    setResult(null);
    setError(null);
  };

  return (
    <div className="app">
      {/* Header */}
      <header className="header">
        <div className="header-content">
          <div className="logo">
            <span className="logo-icon">🚦</span>
            <div>
              <h1 className="logo-title">PilaPal</h1>
              <p className="logo-sub">AI Queue Chaos Resolver</p>
            </div>
          </div>
          <p className="header-tagline">
            Describe your queue situation — PilaPal will give you the best move. 🇵🇭
          </p>
        </div>
      </header>

      <main className="main">
        {/* Input Section */}
        <section className="input-section">
          <div className="input-card">
            <div className="chips-row">
              {EXAMPLE_CHIPS.map((chip) => (
                <button
                  key={chip.label}
                  className="chip"
                  onClick={() => handleChip(chip.value)}
                >
                  {chip.label}
                </button>
              ))}
            </div>

            <label className="textarea-label" htmlFor="situation-input">
              Ano ang sitwasyon mo sa pila?
            </label>
            <textarea
              id="situation-input"
              className="textarea"
              placeholder="Halimbawa: Naka-pila ako sa Registrar, kailangan ko ng COR, pero may klase ako ng 1PM at sobrang haba ng pila..."
              value={situation}
              onChange={(e) => setSituation(e.target.value)}
              rows={5}
            />
            <p className="char-count">{situation.length} characters</p>

            <div className="button-row">
              <button
                id="demo-btn"
                className="btn btn-secondary"
                onClick={handleDemo}
                disabled={loading}
              >
                🎬 Demo Mode
              </button>
              <button
                id="resolve-btn"
                className="btn btn-primary"
                onClick={handleResolve}
                disabled={loading || !situation.trim()}
              >
                {loading ? (
                  <>
                    <span className="spinner" />
                    Analyzing...
                  </>
                ) : (
                  '⚡ Resolve Chaos'
                )}
              </button>
            </div>
          </div>
        </section>

        {/* Error */}
        {error && (
          <div className="error-banner">
            <span>❌</span> {error}
          </div>
        )}

        {/* Loading state */}
        {loading && (
          <div className="loading-section">
            <div className="loading-card">
              <div className="loading-spinner-large" />
              <p className="loading-text">Sinusuri ng PilaPal ang iyong sitwasyon...</p>
              <p className="loading-sub">Hintay lang sandali 🙏</p>
            </div>
          </div>
        )}

        {/* Results */}
        {result && !loading && <ResponseCards data={result} />}
      </main>

      <footer className="footer">
        <p>PilaPal — Built for Filipino queue warriors 🇵🇭 • Powered by Gemini AI</p>
      </footer>
    </div>
  );
}
