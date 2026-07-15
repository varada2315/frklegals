import { useState, useEffect } from 'react';
import { Navigation } from './components/Navigation';
import { Footer } from './components/Footer';
import { Home } from './pages/Home';
import { About } from './pages/About';
import { PracticeAreas } from './pages/PracticeAreas';
import { CaseResults } from './pages/CaseResults';
import { Contact } from './pages/Contact';
import { DisclaimerModal } from './components/DisclaimerModal';

function App() {
  const [currentPage, setCurrentPage] = useState<string>('home');
  const [isDisclaimerOpen, setIsDisclaimerOpen] = useState<boolean>(false);

  useEffect(() => {
    // Check if the user has already acknowledged/accepted the disclaimer in the current session
    const isAccepted = sessionStorage.getItem('disclaimerAccepted');
    if (!isAccepted) {
      setIsDisclaimerOpen(true);
    }
  }, []);

  const handleAgreeDisclaimer = () => {
    sessionStorage.setItem('disclaimerAccepted', 'true');
    setIsDisclaimerOpen(false);
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <Home onPageChange={setCurrentPage} />;
      case 'about':
        return <About />;
      case 'practice-areas':
        return <PracticeAreas />;
      case 'case-results':
        return <CaseResults />;
      case 'contact':
        return <Contact />;
      default:
        return <Home onPageChange={setCurrentPage} />;
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-paper text-charcoal transition-colors duration-300">
      {/* Disclaimer Modal */}
      <DisclaimerModal isOpen={isDisclaimerOpen} onAgree={handleAgreeDisclaimer} />

      {/* Sticky Navigation */}
      <Navigation currentPage={currentPage} onPageChange={setCurrentPage} />

      {/* Main Content Area */}
      <main className="flex-grow">
        {renderPage()}
      </main>

      {/* Footer */}
      <Footer onPageChange={setCurrentPage} />
    </div>
  );
}

export default App;
