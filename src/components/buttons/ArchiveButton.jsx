import React from 'react';
import PropTypes from 'prop-types';
import { MdArchive, MdUnarchive } from 'react-icons/md';

function ArchiveButton({ id, archived, onArchive }) {
  return <button type="button" className="note-item__archive-button" onClick={() => onArchive(id, archived)}>{archived ? <MdUnarchive /> : <MdArchive />}</button>;
}

ArchiveButton.propType = {
  id: PropTypes.string.isRequired,
  archived: PropTypes.bool.isRequired,
  onArchive: PropTypes.func.isRequired,
};

export default ArchiveButton;
