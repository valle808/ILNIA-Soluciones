import React, { useState } from 'react';

export default function Calculator() {
  const [a, setA] = useState('');
  const [b, setB] = useState('');
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleCalculate = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const response = await fetch('/api/sum', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ a: Number(a), b: Number(b) })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Something went wrong. Please try again.');
      }

      setResult(data.sum);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="calculator-container">
      <style>{`
        .calculator-container {
          font-family: system-ui;
          max-width: 400px;
          margin: 2rem auto;
          padding: 1.5rem;
          border: 1px solid #ccc;
          border-radius: 6px;
          background-color: #f9f9f9;
          color: #333;
        }

        .calculator-title {
          margin-top: 0;
          margin-bottom: 1rem;
          font-size: 1.25rem;
          color: #222;
        }

        .calculator-form {
          display: flex;
          gap: 10px;
          align-items: center;
        }

        .calculator-input {
          width: 80px;
          padding: 6px 10px;
          border: 1px solid #ccc;
          border-radius: 4px;
          font-size: 14px;
          text-align: center;
        }

        .calculator-input:focus {
          outline: none;
          border-color: #007bff;
        }

        .calculator-button {
          padding: 6px 12px;
          background-color: #007bff;
          color: #fff;
          border: 1px solid #0069d9;
          border-radius: 4px;
          font-size: 14px;
          cursor: pointer;
        }

        .calculator-button:hover {
          background-color: #0069d9;
        }

        .calculator-button:disabled {
          background-color: #e0e0e0;
          border-color: #d0d0d0;
          color: #888;
          cursor: not-allowed;
        }

        .result-message {
          margin-top: 1rem;
          font-size: 16px;
          font-weight: bold;
          color: #28a745;
        }

        .error-message {
          margin-top: 1rem;
          font-size: 14px;
          color: #dc3545;
          font-weight: bold;
        }
      `}</style>

      <h3 className="calculator-title">Calculator</h3>

      <form className="calculator-form" onSubmit={handleCalculate}>
        <input
          type="text"
          className="calculator-input"
          value={a}
          onChange={(e) => setA(e.target.value)}
          placeholder="a"
          disabled={loading}
        />

        <input
          type="text"
          className="calculator-input"
          value={b}
          onChange={(e) => setB(e.target.value)}
          placeholder="b"
          disabled={loading}
        />

        <button
          type="submit"
          className="calculator-button"
          disabled={loading}
        >
          {loading ? 'Calculating...' : 'Calculate'}
        </button>
      </form>

      {result !== null && (
        <div className="result-message">
          Result: {result}
        </div>
      )}

      {error && (
        <div className="error-message">
          Error: {error}
        </div>
      )}
    </div>
  );
}
