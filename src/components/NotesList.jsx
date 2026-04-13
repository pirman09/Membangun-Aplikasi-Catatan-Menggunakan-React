import React from 'react';
import NoteItem from './NoteItem';

function NotesList({ notes, onDelete, onArchive, dataTestId = 'notes-list', searchKeyword }) {
  // [Basic] Validasi apakah notes ada isinya
  const hasNotes = notes && notes.length > 0;

  if (!hasNotes) {
    return (
      <div className="notes-list" data-testid={dataTestId}>
        {/* [Basic] Pesan kosong yang informatif */}
        <p
          className="notes-list__empty-message"
          data-testid={`${dataTestId}-empty`}
        >
          Tidak ada catatan untuk ditampilkan.
        </p>
      </div>
    );
  }

  // [Advanced] Fungsi untuk mengelompokkan catatan berdasarkan Bulan & Tahun
  const groupNotesByMonth = (notes) => {
    return notes.reduce((groups, note) => {
      const date = new Date(note.createdAt);
      const monthYear = date.toLocaleString('id-ID', { month: 'long', year: 'numeric' });

      if (!groups[monthYear]) {
        groups[monthYear] = [];
      }
      groups[monthYear].push(note);
      return groups;
    }, {});
  };

  const groupedNotes = groupNotesByMonth(notes);

  return (
    <div className="notes-list" data-testid={dataTestId}>
      {/* [Advanced] Render catatan per grup bulan-tahun */}
      {Object.entries(groupedNotes).map(([monthYear, group]) => (
        <section key={monthYear} className="notes-group" style={{ marginBottom: '2rem' }}>
          <h3 className="notes-group__label" style={{ borderBottom: '1px solid #ccc', marginBottom: '1rem' }}>
            {monthYear}
          </h3>
          <div className="notes-list__grid" style={{ display: 'grid', gap: '16px' }}>
            {/* [Basic] Perulangan map untuk merender NoteItem */}
            {group.map((note) => (
              <NoteItem
                key={note.id}
                note={note}
                onDelete={onDelete}
                onArchive={onArchive}
                searchKeyword={searchKeyword} // Diteruskan untuk fitur highlight
              />
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}

export default NotesList;