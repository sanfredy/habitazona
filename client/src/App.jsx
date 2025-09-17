import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Home from './components/Home';
import Buscar from './components/Buscar';
import Publicar from './components/Publicar';

function App() {
  const [activeTab, setActiveTab] = useState('home');

  const renderContent = () => {
    switch(activeTab) {
      case 'home': return <Home />;
      case 'buscar': return <Buscar />;
      case 'publicar': return <Publicar />;
      default: return <Home />;
    }
  };

  return (
    <div className="App">
      <Navbar activeTab={activeTab} setActiveTab={setActiveTab} />
      <main className="container-fluid">
        {renderContent()}
      </main>
    </div>
  );
}

export default App;
