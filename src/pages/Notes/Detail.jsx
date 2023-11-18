import React from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import DetailItem from '../../components/notes/DetailItem';
import LocaleContext from '../../context/LocaleContext';
import {
  archiveNote, deleteNote, getNote, unarchiveNote,
} from '../../utils/network-data';

function Detail() {
  const navigate = useNavigate();
  const { id } = useParams();
  const { locale } = React.useContext(LocaleContext);
  const [notes, setNotes] = React.useState({});

  const onDeleteHandler = (val) => {
    deleteNote(val)
      .then((res) => {
        if (!res.error) {
          navigate(-1);
        }
      })
      .catch((e) => {
        alert(e);
      });
  };

  const onArchiveHandler = (val, archived) => {
    archived ? unarchiveNote(val).then((res) => {
      if (!res.error) {
        navigate(-1);
      } else {
        setNotes(null);
      }
    }) : archiveNote(val).then((res) => {
      if (!res.error) {
        navigate(-1);
      } else {
        setNotes(null);
      }
    });
  };

  React.useEffect(() => {
    async function fetchNotesData() {
      const res = await getNote(id);
      setNotes(res.data);
    }

    fetchNotesData();

    return () => {
      setNotes(null);
    };
  }, [id]);
  return (
    <div>
      {
        notes === null ? (
          <p className="notes-list__empty-message">{locale === 'id' ? 'Catatan Tidak Ditemukan' : 'Notes Not Found'}</p>
        ) : (
          <DetailItem path="detail" {...notes} onDelete={onDeleteHandler} onArchive={onArchiveHandler} />
        )
    }
    </div>
  );
}

export default Detail;
