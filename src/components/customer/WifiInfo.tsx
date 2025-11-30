import React from 'react';
import { Wifi, Copy } from 'lucide-react';
import { WifiNetwork } from '../../types';

const wifiNetworks: WifiNetwork[] = [
 { name: 'RajathaMahal', password: 'Rajathamahal$7999', floorNote: 'Use this if you are on the third floor' },
  { name: 'RajathaMahal~', password: 'RajathaMahal', floorNote: 'Use this if you are on the fourth floor' },
];

export default function WifiInfo() {
  const copyToClipboard = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      alert('Password copied to clipboard!');
    } catch (err) {
      alert('Failed to copy. Please try manually.');
    }
  };

  return (
    <div className="bg-black/50 rounded-xl border border-red-800 p-6">
      <div className="flex items-center mb-6">
        <Wifi className="w-8 h-8 text-blue-500 mr-3" />
        <h2 className="text-2xl font-bold text-white">Wi-Fi Networks</h2>
      </div>

      <div className="space-y-4">
        {wifiNetworks.map((network) => (
          <div
            key={network.name}
            className="p-4 bg-black/30 rounded-lg border border-red-900/50"
          >
            <div className="flex justify-between items-center mb-2">
              <h3 className="text-xl font-semibold text-white">{network.name}</h3>
              <Wifi className="w-6 h-6 text-blue-500" />
            </div>

            {network.floorNote && (
              <p className="text-sm text-yellow-300 mb-2 italic">{network.floorNote}</p>
            )}

            <div className="flex justify-between items-center">
              <p className="font-mono text-gray-300">{network.password}</p>
              <button
                onClick={() => copyToClipboard(network.password)}
                className="p-2 hover:bg-blue-500/10 rounded-full transition-colors"
                title="Copy password"
              >
                <Copy className="w-5 h-5 text-blue-500" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
