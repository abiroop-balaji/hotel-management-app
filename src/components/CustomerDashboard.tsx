import React, { useState } from 'react';
import { ArrowLeft } from 'lucide-react';
import TvGuide from './customer/TvGuide';
import WifiInfo from './customer/WifiInfo';
import ServiceCall from './customer/ServiceCall';
import CustomerOptions from './CustomerOptions';

type View = 'main' | 'tv' | 'wifi' | 'service';

export default function CustomerDashboard() {
  const [currentView, setCurrentView] = useState<View>('main');

  const renderBackButton = () => (
    <button
      onClick={() => setCurrentView('main')}
      className="mb-6 inline-flex items-center text-white hover:text-blue-400 transition-colors"
    >
      <ArrowLeft className="w-6 h-6 mr-2" />
      Back
    </button>
  );

  const renderView = () => {
    switch (currentView) {
      case 'tv':
        return (
          <>
            {renderBackButton()}
            <TvGuide />
          </>
        );
      case 'wifi':
        return (
          <>
            {renderBackButton()}
            <WifiInfo />
          </>
        );
      case 'service':
        return (
          <>
            {renderBackButton()}
            <ServiceCall />
          </>
        );
      default:
        return <CustomerOptions onViewChange={setCurrentView} />;
    }
  };

  return (
    <div className="max-w-4xl mx-auto">
      {renderView()}
    </div>
  );
}