import React from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import StatusCard from './components/StatusCard';
import './index.css';

function App() {
  return (
    <>
      <Header />

      <main className="container">

        <div className="exercise-block">
          <h2 className="exercise-title">Exercise 1</h2>
          <button className="btn">Button</button>
        </div>

        <div className="exercise-block">
          <h2 className="exercise-title">Exercise 2</h2>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
            <StatusCard type="success">success</StatusCard>
            <StatusCard type="error">Failed</StatusCard>

          </div>
        </div>

      </main>

      <Footer />
    </>
  );
}

export default App;
