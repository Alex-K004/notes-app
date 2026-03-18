import React from 'react';
import './NoteCard.css';

const NoteCard = ({ note, onDelete, isLoading }) => {
  return (
    <div className="note-card">
      <div className="note-content">
        <p>{note.content}</p>
        <small>ID: {note.id}</small>
      </div>
      <button
        onClick={() => onDelete(note.id)}
        className="delete-btn"
        disabled={isLoading}
        title="Удалить заметку"
      >
        ×
      </button>
    </div>
  );
};

export default NoteCard;