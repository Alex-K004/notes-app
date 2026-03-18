import React, { useState, useEffect, useCallback } from 'react';
import NotesForm from './components/NotesForm';
import NotesList from './components/NotesList';
import './App.css';

const API_URL = 'http://localhost:7070/notes';

function App() {
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [operationLoading, setOperationLoading] = useState(false);

  // Загрузка заметок
  const fetchNotes = useCallback(async () => {
    setLoading(true);
    setError(null);
    
    try {
      console.log('Загружаем заметки с сервера...');
      const response = await fetch(API_URL);
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const data = await response.json();
      console.log('Получены заметки:', data);
      
      // Убедимся, что данные - это массив
      if (Array.isArray(data)) {
        setNotes(data);
      } else {
        console.error('Полученные данные не являются массивом:', data);
        setNotes([]);
      }
    } catch (err) {
      setError('Ошибка при загрузке заметок: ' + err.message);
      console.error('Error fetching notes:', err);
    } finally {
      setLoading(false);
    }
  }, []);

  // Загрузка при монтировании
  useEffect(() => {
    fetchNotes();
  }, [fetchNotes]);

  // Добавление заметки
  const addNote = async (content) => {
    setOperationLoading(true);
    setError(null);
    
    try {
      console.log('Отправляем новую заметку:', content);
      
      const response = await fetch(API_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ content }), // Отправляем только content, id сгенерирует сервер
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const newNote = await response.json();
      console.log('Заметка добавлена на сервере:', newNote);

      // Обновляем список заметок
      await fetchNotes();
    } catch (err) {
      setError('Ошибка при добавлении заметки: ' + err.message);
      console.error('Error adding note:', err);
    } finally {
      setOperationLoading(false);
    }
  };

  // Удаление заметки
  const deleteNote = async (id) => {
    setOperationLoading(true);
    setError(null);
    
    try {
      console.log(`Удаляем заметку с id: ${id}`);
      
      const response = await fetch(`${API_URL}/${id}`, {
        method: 'DELETE',
      });

      if (!response.ok && response.status !== 204) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      console.log('Заметка удалена с сервера');

      // Обновляем список заметок
      await fetchNotes();
    } catch (err) {
      setError('Ошибка при удалении заметки: ' + err.message);
      console.error('Error deleting note:', err);
    } finally {
      setOperationLoading(false);
    }
  };

  return (
    <div className="app">
      <header className="app-header">
        <h1>📝 Менеджер заметок</h1>
        <button 
          onClick={fetchNotes} 
          className="refresh-btn"
          disabled={loading || operationLoading}
        >
          🔄 {loading ? 'Загрузка...' : 'Обновить'}
        </button>
      </header>

      <main className="app-main">
        <NotesForm onAddNote={addNote} isLoading={operationLoading} />
        
        {error && (
          <div className="error-container">
            <p className="error-text">{error}</p>
            <button onClick={fetchNotes} className="retry-btn">
              Повторить попытку
            </button>
          </div>
        )}

        {loading ? (
          <div className="loading-container">
            <div className="loading-spinner"></div>
            <p>Загрузка заметок...</p>
          </div>
        ) : (
          <>
            <div className="notes-count">
              Всего заметок: {notes.length}
            </div>
            <NotesList 
              notes={notes} 
              onDeleteNote={deleteNote}
              isLoading={operationLoading}
            />
          </>
        )}
      </main>
    </div>
  );
}

export default App;