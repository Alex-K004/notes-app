import React from 'react';
import NoteCard from './NoteCard';
import './NotesList.css';

const NotesList = ({ notes, onDeleteNote, isLoading }) => {
  if (notes.length === 0) {
    return (
      <div className="notes-list empty">
        <p className="empty-message">Нет заметок. Создайте первую заметку!</p>
      </div>
    );
  }

  return (
    <div className="notes-list">
      {notes.map((note) => (
        <NoteCard
          key={note.id}
          note={note}
          onDelete={onDeleteNote}
          isLoading={isLoading}
        />
      ))}
    </div>
  );
};

export default NotesList;