import React from 'react';
import PropTypes from 'prop-types';
import NoteItemContent from './NoteItemContent';
import DeleteButton from '../buttons/DeleteButton';
import ArchiveButton from '../buttons/ArchiveButton';
import LocaleContext from '../../context/LocaleContext';

function NoteItem({ id, title, body, archived, createdAt, onDelete, onArchive }) {
  const { locale } = React.useContext(LocaleContext);

  return (
    <>
      <div className="note-item">
        {
          <p className={archived ? 'note-label archive-note-label' : 'note-label active-note-label'}>
            {archived ? 
             locale === 'id' ? 'Terasip' : 'Archive' 
             : locale === 'id' ? 'Aktif' : 'Active'}
          </p>
        }
        
        <NoteItemContent id={id} title={title} createdAt={createdAt} body={body} />
        <div className='note-item__action'>
          <DeleteButton id={id} onDelete={onDelete} />
          <ArchiveButton id={id} archived={archived} onArchive={onArchive} />
        </div>
      </div>
    </>
  )
}

NoteItem.propTypes = {
  id: PropTypes.string.isRequired,
  title: PropTypes.string.isRequired,
  body: PropTypes.string.isRequired,
  archived: PropTypes.bool.isRequired,
  createdAt: PropTypes.string.isRequired,
  onDelete: PropTypes.func.isRequired,
  onArchive: PropTypes.func.isRequired,
}

 
export default NoteItem;