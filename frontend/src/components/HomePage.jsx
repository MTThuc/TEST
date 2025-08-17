import React, { useState } from 'react';
import Header from './Header';
import InputSection from './InputSection';
import ResultsSection from './ResultsSection';
import { calculateCentroid } from '../utils/calculations';

const HomePage = () => {
  const [points, setPoints] = useState([]);
  const [results, setResults] = useState(null);

  const handlePointsUpdate = (newPoints) => {
    setPoints(newPoints);
    if (newPoints.length > 0) {
      const calculatedResults = calculateCentroid(newPoints);
      setResults(calculatedResults);
    } else {
      setResults(null);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
      <Header />
      <div className="container mx-auto px-6 py-8">
        <div className="grid lg:grid-cols-2 gap-8">
          <InputSection onPointsUpdate={handlePointsUpdate} points={points} />
          <ResultsSection results={results} points={points} />
        </div>
      </div>
    </div>
  );
};

export default HomePage;