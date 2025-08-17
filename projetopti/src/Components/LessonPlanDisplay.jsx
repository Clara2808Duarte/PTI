// src/components/LessonPlanDisplay.jsx
import React from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';

const LessonPlanDisplay = ({ plan }) => {
  if (!plan) return null;

  return (
    <div className="lesson-display">
      <h2>Seu Plano de Aula Personalizado</h2>
      <ReactMarkdown remarkPlugins={[remarkGfm]}>{plan}</ReactMarkdown>
    </div>
  );
};

export default LessonPlanDisplay;