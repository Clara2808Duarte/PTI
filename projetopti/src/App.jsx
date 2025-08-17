// src/App.jsx
import React, { useState } from 'react';
import LessonPlanForm from './Components/LessonPlanForm';
import LessonPlanDisplay from './Components/LessonPlanDisplay';
import { generatePlanFromAPI } from './api';
import './App.css';

function App() {
  const [lessonPlan, setLessonPlan] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleGeneratePlan = async (formData) => {
    setIsLoading(true);
    setError(null);
    setLessonPlan('');
    try {
      const plan = await generatePlanFromAPI(formData);
      setLessonPlan(plan);
    } catch (err) {
      setError('Houve um erro ao gerar o plano de aula. Tente novamente.');
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="App">
      <header>
        <h1>Assistente de Plano de Aula Inclusivo</h1>
        <p>Crie planos de aula adaptados para as necessidades de todos os seus alunos.</p>
      </header>
      <main>
        <LessonPlanForm onGeneratePlan={handleGeneratePlan} isLoading={isLoading} />
        {isLoading && <div className="loading-spinner">Gerando...</div>}
        {error && <div className="error-message">{error}</div>}
        <LessonPlanDisplay plan={lessonPlan} />
      </main>
    </div>
  );
}

export default App;