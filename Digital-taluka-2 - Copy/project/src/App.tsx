import React, { useState } from 'react';
import FormListing from './components/FormListing';
import FarmerForm from './components/FarmerForm';
import TractorSubsidyBanas from './components/TractorSubsidyBanas';
import PakRakshanFenshingtar from './components/PakRakshanFenshingtar';

type CurrentView = 'listing' | 'tractorForm' | 'banasForm';
function App() {
  const [currentView, setCurrentView] = useState<CurrentView>('listing');

  const handleFormSelect = (formType: string) => {
    if (formType === 'tractor-subsidy') {
      setCurrentView('tractorForm');
    } else if (formType === 'tractor-subsidy-banas') {
      setCurrentView('banasForm'); 
    } else if (formType === 'crop-protection') {
      setCurrentView('cropprotection'); 
    }
    
  };

  const handleBackToListing = () => {
    setCurrentView('listing');
  };

  const renderCurrentView = () => {
    switch (currentView) {
      case 'tractorForm':
        return <FarmerForm onBack={handleBackToListing} />;
      case 'banasForm':
        return <TractorSubsidyBanas onBack={handleBackToListing} />;
        case 'cropprotection':
        return <PakRakshanFenshingtar onBack={handleBackToListing} />;
      default:
        return <FormListing onFormSelect={handleFormSelect} />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-100">
      {renderCurrentView()}
    </div>
  );
}

export default App;