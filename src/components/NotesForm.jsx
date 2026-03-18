import React, { useState } from 'react';
import './NotesForm.css';

const NotesForm = ({ onAddNote, isLoading }) => {
  const [content, setContent] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Валидация
    if (!content.trim()) {
      setError('Заметка не может быть пустой');
      return;
    }

    setError('');
    await onAddNote(content);
    setContent('');
  };

  return (
    <form className="notes-form" onSubmit={handleSubmit}>
      <div className="form-group">
        <textarea
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder="Введите текст заметки..."
          disabled={isLoading}
          rows="3"
        />
        {error && <div className="error-message">{error}</div>}
      </div>
      <button 
        type="submit" 
        disabled={isLoading || !content.trim()}
        className="submit-btn"
      >
        {isLoading ? 'Добавление...' : 'Добавить заметку'}
      </button>
    </form>
  );
};

export default NotesForm;