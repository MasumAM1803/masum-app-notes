import React from "react";
import PropTypes from "prop-types";
import DeleteButton from "../buttons/DeleteButton";
import ArchiveButton from "../buttons/ArchiveButton";
import LocaleContext from "../../context/LocaleContext";

function DetailItem({id, title, createdAt, body, archived, onDelete, onArchive}) {
    const options = {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric',
    };
    const { locale } = React.useContext(LocaleContext);

    return (
        <>
            <div className="detail-page">
                <div className='detail-note-item__action'>
                    <DeleteButton id={id} onDelete={onDelete} />
                    <ArchiveButton id={id} archived={archived} onArchive={onArchive} />
                </div>
                <div className="note-item__content">
                <p className={archived ? 'detail-note-label archive-note-label' : 'detail-note-label active-note-label'}>
                  {archived
                    ? locale === 'id' ? 'Terasip' : 'Archive'
                    : locale === 'id' ? 'Aktif' : 'Active'}
                </p>
                    <h3 className="note-item__title">{title}</h3>
                    <p className="note-item__date">{createdAt ? new Date(createdAt).toLocaleDateString("id-ID", options) : ''}</p>
                    <p className="note-item__body">{body}</p>
                </div>
            </div>
        </>
    )
}

DetailItem.propTypes = {
    id: PropTypes.string,
    title: PropTypes.string,
    createdAt: PropTypes.string,
    body: PropTypes.string,
    archived: PropTypes.bool,
    onDelete: PropTypes.func,
    onArchive: PropTypes.func,
}

export default DetailItem;