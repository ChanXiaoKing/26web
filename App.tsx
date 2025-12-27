
import React, { useState } from 'react';
import { Layout } from './components/Layout';
import { Home } from './pages/Home';
import { MajorDetail } from './pages/MajorDetail';
import { Scenarios } from './pages/Scenarios';
import { Curriculum } from './pages/Curriculum';
import { Career } from './pages/Career';
import { Culture } from './pages/Culture';
import { About } from './pages/About';
import { PageType } from './types';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<PageType>('home');

  const renderPage = () => {
    switch (currentPage) {
      case 'home': return <Home onNavigate={setCurrentPage} />;
      case 'major': return <MajorDetail />;
      case 'scenarios': return <Scenarios />;
      case 'curriculum': return <Curriculum />;
      case 'career': return <Career />;
      case 'culture': return <Culture />;
      case 'about': return <About />;
      default: return <Home onNavigate={setCurrentPage} />;
    }
  };

  return (
    <Layout activePage={currentPage} onNavigate={setCurrentPage}>
      {renderPage()}
    </Layout>
  );
};

export default App;
