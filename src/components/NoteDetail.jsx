import React from "react";
import PropTypes from "prop-types";
import DeleteButton from "./buttons/DeleteButton";
import ArchiveButton from "./buttons/ArchiveButton";

function NoteDetail({id, title, createdAt, body, archived, onDelete, onArchive, path}) {
    const options = {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric',
    };
    return (
        <>
            <div className="detail-page">
                <div className='detail-note-item__action'>
                    <DeleteButton id={id} onDelete={onDelete} />
                    <ArchiveButton id={id} archived={archived} onArchive={onArchive} />
                </div>
                <div className="note-item__content">
                    {
                        path === 'detail' && <p className={archived ? 'detail-note-label archive-note-label' : 'detail-note-label active-note-label'}>{archived ? 'Archive' : 'Active'}</p>
                    }
                    <h3 className="note-item__title">{title}</h3>
                    <p className="note-item__date">{new Date(createdAt).toLocaleDateString("id-ID", options)}</p>
                    <p className="note-item__body">{body}</p>
                </div>
            </div>
        </>
    )
}

NoteDetail.propTypes = {
    id: PropTypes.string,
    path: PropTypes.string,
    title: PropTypes.string.isRequired,
    createdAt: PropTypes.string.isRequired,
    body: PropTypes.string.isRequired,
    archived: PropTypes.bool.isRequired,
    onDelete: PropTypes.func,
    onArchive: PropTypes.func,
}

export default NoteDetail;