import React from 'react';
import DetailItem from '../../components/notes/DetailItem';
import { archiveNote, deleteNote, getNote, unarchiveNote } from '../../utils/network-data';
import { useNavigate, useParams } from 'react-router-dom';

function Detail() {
    const navigate = useNavigate();
    const { id } = useParams();
    const [notes, setNotes] = React.useState({});
    
    const onDeleteHandler = (id) => {
        deleteNote(id)
            .then((res) => {
                if (!res.error) {
                    navigate('/');
                }
            })
            .catch((e) => {
                alert(e)
            })
    }

    const onArchiveHandler = (id, archived) => {
        archived ? unarchiveNote(id).then((res) => {
            if (!res.error) {
                setNotes(res.data);
                navigate('/');
            } else {
                setNotes(null);
            }
        }) : archiveNote(id).then((res) => {
            if (!res.error) {
                setNotes(res.data);
                navigate('/notes/archived');
            } else {
                setNotes(null);
            }
        })
    }

    React.useEffect(() => {
        getNote(id)
            .then((res) => {
                if (!res.error) {
                    setNotes(res.data);
                } else {
                    setNotes(null);
                }
            })
            .catch((e) => {
                console.log(e);
            })
    }, [id])
    return (
        <>
            {
                notes === null ? (
                    <p className="notes-list__empty-message">Notes Not Found</p>
                ) : (
                    <>
                        {/* <SearchBar keyword={this.state.keyword} keywordChange={this.onKeywordChangeHandler} /> */}
                        <h1>All Notes</h1>
                        <DetailItem path='detail' {...notes} onDelete={onDeleteHandler} onArchive={onArchiveHandler}/>
                    </>
                )
            }
        </>
    );
}

export default Detail;
