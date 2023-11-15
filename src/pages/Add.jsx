import React from "react";
import NoteInput from "../components/forms/NoteInput";
import { addNote } from "../utils/local-data";
import { useNavigate } from "react-router-dom";

function Add() {
    const navigate = useNavigate();

    function onAddNotesHandler(note) {
        addNote(note)
        navigate('/');
    }

    return (
        <>
            <h1>Add New Note</h1>
            <NoteInput addNote={onAddNotesHandler} />

            
        </>
    )
}

export default Add;