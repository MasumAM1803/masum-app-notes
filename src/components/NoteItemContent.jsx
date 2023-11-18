import React from "react";
import PropTypes from 'prop-types';
import { Link } from "react-router-dom";

function NoteItemContent({ id, title, createdAt, body }) {
    const options = {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric',
    };
    return (
        <div className="note-item__content">
            <Link to={`/notes/${id}`}>
                <h3 className="note-item__title">{title}</h3>
            </Link>
            <p className="note-item__date">{new Date(createdAt).toLocaleDateString("id-ID", options)}</p>
            <p className="note-item__body">{body}</p>
        </div>
    )
}

NoteItemContent.propTypes = {
    id: PropTypes.string.isRequired,
    title: PropTypes.string.isRequired,
    createdAt: PropTypes.string.isRequired,
    body: PropTypes.string.isRequired,
}

export default NoteItemContent;