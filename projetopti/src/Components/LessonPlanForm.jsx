// src/components/LessonPlanForm.jsx
import React, { useState } from 'react';

const NEURODIVERGENCES_OPTIONS = [
  { id: 'TDAH', label: 'TDAH' },
  { id: 'TEA', label: 'Transtorno do Espectro Autista (TEA)' },
  { id: 'Dislexia', label: 'Dislexia' },
  { id: 'Discalculia', label: 'Discalculia' },
];

const LessonPlanForm = ({ onGeneratePlan, isLoading }) => {
  const [formData, setFormData] = useState({
    topic: '',
    subject: '',
    grade: '',
    duration: '',
    objectives: '',
    resources: '',
    neurodivergences: [],
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({ ...prevData, [name]: value }));
  };

  const handleCheckboxChange = (e) => {
    const { value, checked } = e.target;
    setFormData((prevData) => {
      if (checked) {
        return { ...prevData, neurodivergences: [...prevData.neurodivergences, value] };
      } else {
        return { ...prevData, neurodivergences: prevData.neurodivergences.filter((item) => item !== value) };
      }
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onGeneratePlan(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="lesson-form">
      <div className="form-grid">
        <div className="form-group">
          <label htmlFor="topic">Tema da Aula</label>
          <input type="text" id="topic" name="topic" value={formData.topic} onChange={handleChange} required />
        </div>
        <div className="form-group">
          <label htmlFor="subject">Disciplina</label>
          <input type="text" id="subject" name="subject" value={formData.subject} onChange={handleChange} required />
        </div>
        <div className="form-group">
          <label htmlFor="grade">Ano Escolar</label>
          <input type="text" id="grade" name="grade" value={formData.grade} onChange={handleChange} required />
        </div>
        <div className="form-group">
          <label htmlFor="duration">Duração da Aula</label>
          <input type="text" id="duration" name="duration" value={formData.duration} onChange={handleChange} required />
        </div>
      </div>
      <div className="form-group">
        <label htmlFor="objectives">Objetivos de Aprendizagem (um por linha)</label>
        <textarea id="objectives" name="objectives" value={formData.objectives} onChange={handleChange} rows="3" required />
      </div>
      <div className="form-group">
        <label htmlFor="resources">Recursos Disponíveis</label>
        <textarea id="resources" name="resources" value={formData.resources} onChange={handleChange} rows="2" />
      </div>

      <div className="form-group">
        <label>Neurodivergências para Adaptação</label>
        <div className="checkbox-group">
          {NEURODIVERGENCES_OPTIONS.map((option) => (
            <div key={option.id} className="checkbox-item">
              <input type="checkbox" id={option.id} value={option.id} onChange={handleCheckboxChange} />
              <label htmlFor={option.id}>{option.label}</label>
            </div>
          ))}
        </div>
      </div>
      
      <button type="submit" disabled={isLoading}>
        {isLoading ? 'Gerando Plano...' : 'Gerar Plano de Aula'}
      </button>
    </form>
  );
};

export default LessonPlanForm;