import React from 'react';
import { showFormattedDate } from '../utils';

// TODO [Skilled] Komponen terpisah untuk tombol aksi
function NoteActionButton({ variant, onClick, children, dataTestId }) {
  const className = variant === 'delete' ? 'note-item__delete-button' : 'note-item__archive-button';
  return (
    <button
      className={className}
      type="button"
      onClick={onClick}
      data-testid={dataTestId}
    >
      {children}
    </button>
  );
}

function NoteItem({ note, onDelete, onArchive, searchKeyword = '' }) {

  // Fungsi pembantu untuk menyorot kata kunci (Highlighting) - [Advanced]
  const renderHighlightedText = (text, highlight) => {
    if (!highlight.trim()) {
      return text;
    }
    const regex = new RegExp(`(${highlight})`, 'gi');
    const parts = text.split(regex);

    return parts.map((part, index) =>
      regex.test(part) ? (
        <mark key={index} data-testid="text-highlight">{part}</mark>
      ) : (
        part
      )
    );
  };

  return (
    <div
      className="note-item"
      data-testid="note-item"
      data-note-id={note?.id}
    >
      <div className="note-item__content" data-testid="note-item-content">
        {/* [Basic] Tampilkan judul & [Advanced] Sorot kata kunci */}
        <h3 className="note-item__title" data-testid="note-item-title">
          {renderHighlightedText(note.title, searchKeyword)}
        </h3>

        {/* [Basic] Gunakan util showFormattedDate */}
        <p className="note-item__date" data-testid="note-item-date">
          {showFormattedDate(note.createdAt)}
        </p>

        {/* [Basic] Tampilkan isi & [Advanced] Sorot kata kunci */}
        <p className="note-item__body" data-testid="note-item-body">
          {renderHighlightedText(note.body, searchKeyword)}
        </p>
      </div>

      <div className="note-item__action" data-testid="note-item-action">
        {/* [Skilled] Menggunakan komponen NoteActionButton */}
        <NoteActionButton
          variant="delete"
          onClick={() => onDelete(note.id)}
          dataTestId="note-item-delete-button"
        >
          Delete
        </NoteActionButton>

        {/* [Advanced] Tombol Arsip/Pindahkan dengan label dinamis */}
        <NoteActionButton
          variant="archive"
          onClick={() => onArchive(note.id)}
          dataTestId="note-item-archive-button"
        >
          {note.archived ? 'Pindahkan' : 'Arsipkan'}
        </NoteActionButton>
      </div>
    </div>
  );
}

export default NoteItem;