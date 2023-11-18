import React from 'react';
import PropTypes from 'prop-types';
import { FiTrash2 } from 'react-icons/fi';

function DeleteButton({ id, onDelete }) {
  return <button type="button" className="note-item__delete-button" onClick={() => onDelete(id)} aria-label="logout"><FiTrash2 /></button>;
}

DeleteButton.propType = {
  id: PropTypes.string.isRequired,
  onDelete: PropTypes.func.isRequired,
};

export default DeleteButton;
