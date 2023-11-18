import React from "react";
import { useNavigate } from "react-router-dom";
import { addNote } from "../../utils/network-data";

function Add() {
    const [title, setTitle] = React.useState('');
    const [body, setBody] = React.useState('');
    const navigate = useNavigate();

    function onTitleChangeHandler(event) {
        let title = event.target.value;
        if (title.length > 50) {
            setTitle(title.slice(0, 50));
        } else {
            setTitle(title);
        }
    }

    function onBodyChangeHandler(event) {
        setBody(event.target.value);
    }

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
            <h1>Add New Note</h1>
            <form className='note-input' onSubmit={onSubmitHandler}>
                <input type="text" placeholder="Title" value={title} onChange={onTitleChangeHandler} />
                <p className={title ? '' : 'd-none'}>Max Karakter: {50 - title.length}</p>
                <textarea rows={5} style={{ resize: 'none'}} placeholder="Body" value={body} onChange={onBodyChangeHandler} />
                <button type="submit">Tambah</button>
            </form>
        </>
    )
}

export default Add;