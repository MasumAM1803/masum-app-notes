import React from 'react';
import DetailItem from '../../components/notes/DetailItem';
import LocaleContext from '../../context/LocaleContext';
import { archiveNote, deleteNote, getNote, unarchiveNote } from '../../utils/network-data';
import { useNavigate, useParams } from 'react-router-dom';

function Detail() {
    const navigate = useNavigate();
    const { id } = useParams();
    const { locale } = React.useContext(LocaleContext);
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
                    <p className="notes-list__empty-message">{locale === 'id' ? 'Catatan Tidak Ditemukan' : 'Notes Not Found'}</p>
                ) : (
                    <>
                        <DetailItem path='detail' {...notes} onDelete={onDeleteHandler} onArchive={onArchiveHandler}/>
                    </>
                )
            }
        </>
    );
}

export default Detail;
