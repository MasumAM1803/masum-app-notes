import React from 'react';
import NoteItem from './NoteItem';
import PropTypes from 'prop-types';
import LocaleContext from '../context/LocaleContext';

function NoteList({ path, headingText, notes, onDelete, onArchive }) {
 const { locale } = React.useContext(LocaleContext);

 return (
  <>
   <div className='note-app__header'>
    <h1>{headingText}</h1>
   </div>
   <div className="notes-list">
     {
        notes.length === 0 ? (
          <p className='notes-list__empty-message'>{locale === 'id' ? 'Tidak ada data' : 'Data Not Found'}</p>
        ) : (
          notes.map((note) => (
          <NoteItem 
            path={path}
            key={note.id} 
            id={note.id} 
            onDelete={onDelete}
            onArchive={onArchive}
            {...note} />
        ))
       )
     }
   </div>
  </>
 );
}

NoteList.propType = {
  path: PropTypes.string,
  headingText: PropTypes.string.isRequired,
  notes: PropTypes.array.isRequired,
  onDelete: PropTypes.func.isRequired,
  onArchive: PropTypes.func.isRequired,
}

export default NoteList;