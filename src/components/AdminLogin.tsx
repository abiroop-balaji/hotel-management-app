import React, { useState } from 'react';
import { KeyRound } from 'lucide-react';

interface Props {
  onLogin: (success: boolean) => void;
}

export default function AdminLogin({ onLogin }: Props) {
  const [code, setCode] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (code === '123456') {
      onLogin(true);
    } else {
      setError('Invalid code');
      setCode('');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-red-900 to-black">
      <div className="max-w-md w-full bg-black/50 rounded-xl border border-red-800 p-8">
        <div className="text-center mb-8">
          <div className="inline-flex p-4 bg-blue-500/10 rounded-full mb-4">
            <KeyRound className="w-8 h-8 text-blue-500" />
          </div>
          <h2 className="text-2xl font-bold text-white">Hotel Management Login</h2>
          <p className="text-gray-300 mt-2">Enter your 6-digit access code</p>
        </div>

        <form onSubmit={handleSubmit}>
          <input
            type="text"
            maxLength={6}
            value={code}
            onChange={(e) => setCode(e.target.value)}
            className="w-full px-4 py-3 rounded-lg bg-black/30 border border-red-800 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-center text-2xl tracking-widest text-white"
            placeholder="······"
          />
          {error && (
            <p className="text-red-400 text-sm mt-2 text-center">{error}</p>
          )}
          <button
            type="submit"
            className="w-full mt-6 bg-blue-500 text-white py-3 rounded-lg font-semibold hover:bg-blue-600 transition-colors"
          >
            Login
          </button>
        </form>
      </div>
    </div>
  );
}