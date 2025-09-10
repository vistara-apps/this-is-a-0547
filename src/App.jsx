import React, { useState } from 'react';
import { Header } from './components/Header';
import { Marketplace } from './components/Marketplace';
import { CreateService } from './components/CreateService';
import { Dashboard } from './components/Dashboard';
import { ServiceModal } from './components/ServiceModal';

function App() {
  const [currentView, setCurrentView] = useState('marketplace');
  const [selectedService, setSelectedService] = useState(null);

  const handleServiceSelect = (service) => {
    setSelectedService(service);
  };

  const closeServiceModal = () => {
    setSelectedService(null);
  };

  const renderView = () => {
    switch (currentView) {
      case 'marketplace':
        return <Marketplace onServiceSelect={handleServiceSelect} />;
      case 'create':
        return <CreateService />;
      case 'dashboard':
        return <Dashboard />;
      default:
        return <Marketplace onServiceSelect={handleServiceSelect} />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900">
      <Header currentView={currentView} onViewChange={setCurrentView} />
      
      <main className="relative">
        {/* Background pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0 bg-gradient-to-r from-neon-blue/20 to-neon-purple/20" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(0,212,255,0.1),transparent)]" />
        </div>
        
        <div className="relative z-10">
          {renderView()}
        </div>
      </main>

      {selectedService && (
        <ServiceModal
          service={selectedService}
          onClose={closeServiceModal}
        />
      )}
    </div>
  );
}

export default App;