import React from "react";
import { getNote, deleteNote, archiveNote, unarchiveNote } from "../utils/local-data";
import { useNavigate, useParams } from "react-router-dom";
import NoteDetail from "../components/NoteDetail";
import PropTypes from 'prop-types';

function DetailPageWrapper() {
    const navigate = useNavigate();

    const { id } = useParams();
    return <Detail id={String(id)} navigate={navigate} />
}

class Detail extends React.Component {
    constructor(props) {
        super(props)

        this.state = {
            notes: getNote(props.id)
        }

        this.onDeleteNotesHandler = this.onDeleteNotesHandler.bind(this);
        this.onArchiveNotesHandler = this.onArchiveNotesHandler.bind(this);
    }

    onDeleteNotesHandler(id) {
        deleteNote(id);

        this.props.navigate('/');
    }

    onArchiveNotesHandler(id, archived) {
        archived ? unarchiveNote(id) : archiveNote(id);

        this.setState(() => {
            return {
                notes: getNote(id),
            }
        });
    }

    render() {
        if (this.state.notes === null) {
            return (
                <p>Note Not Found</p>
            )
        }
        return (
            <>
                <NoteDetail path='detail' {...this.state.notes} onDelete={this.onDeleteNotesHandler} onArchive={this.onArchiveNotesHandler}/>
            </>
        )
    }
}

Detail.propType = {
    id: PropTypes.string.isRequired,
    navigate: PropTypes.func.isRequired,
}

export default DetailPageWrapper;