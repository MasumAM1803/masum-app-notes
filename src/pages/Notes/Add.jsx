import React from "react";
import LocaleContext from "../../context/LocaleContext";
import useInput from "../../hooks/useInput";
import { useNavigate } from "react-router-dom";
import { addNote } from "../../utils/network-data";

function Add() {
    const [title, onTitleChangeHandler] = useInput('');
    const [body, onBodyChangeHandler] = useInput('');
    const { locale } = React.useContext(LocaleContext);
    const navigate = useNavigate();

    function onSubmitHandler(event) {
        event.preventDefault();
     
        addNote({title, body}).then((res) => {
            if (!res.error) {
                navigate('/')
            }
        })
    }

    return (
        <>
            <h1>{locale === 'id' ? 'Tambah Catatan Baru' : 'Add New Note'}</h1>
            <form className='note-input' onSubmit={onSubmitHandler}>
                <input type="text" placeholder={locale === 'id' ? 'Judul' : 'Title'} value={title} onChange={onTitleChangeHandler} />
                <p className={title ? '' : 'd-none'}>{locale === 'id' ? 'Maksimal Karakter' : 'Max Character'}: {50 - title.length}</p>
                <textarea rows={10} style={{ resize: 'none'}} placeholder={locale === 'id' ? 'Tulis catatanmu...' : 'Write your note...'} value={body} onChange={onBodyChangeHandler} />
                <button type="submit">{locale === 'id' ? 'Tambah' : 'Add'}</button>
            </form>
        </>
    )
}

export default Add;