import React from 'react';
import PropTypes from 'prop-types';
import NoteItem from './NoteItem';
import LocaleContext from '../../context/LocaleContext';

function NoteList({
  headingText, notes, onDelete, onArchive,
}) {
  const { locale } = React.useContext(LocaleContext);

  return (
    <>
      <div className="note-app__header">
        <h1>{headingText}</h1>
      </div>
      <div className="notes-list">
        {
        notes.length === 0 ? (
          <p className="notes-list__empty-message">{locale === 'id' ? 'Catatan Tidak Ditemukan' : 'Notes Not Found'}</p>
        ) : (
          notes.map((note) => (
            <NoteItem
              key={note.id}
              id={note.id}
              onDelete={onDelete}
              onArchive={onArchive}
              {...note}
            />
          ))
        )
     }
      </div>
    </>
  );
}

NoteList.propType = {
  headingText: PropTypes.string.isRequired,
  // eslint-disable-next-line react/forbid-prop-types
  notes: PropTypes.array.isRequired,
  onDelete: PropTypes.func.isRequired,
  onArchive: PropTypes.func.isRequired,
};

export default NoteList;
