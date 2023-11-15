import React from "react";
import List from "../components/List";
import SearchBar from "../components/SearchBar";
import { getArchivedNotes, deleteNote, unarchiveNote } from "../utils/local-data";
import { FiPlusCircle } from 'react-icons/fi';
import { Link } from 'react-router-dom';

class ArchiveNotes extends React.Component {
    constructor(props) {
        super(props)
        this.state = {
            notes: getArchivedNotes(),
            keyword: '',
        }

        this.onDeleteNotesHandler = this.onDeleteNotesHandler.bind(this);
        this.onArchiveNotesHandler = this.onArchiveNotesHandler.bind(this);
        this.onKeywordChangeHandler = this.onKeywordChangeHandler.bind(this);
    }

    onDeleteNotesHandler(id) {
        deleteNote(id);

        this.setState(() => {
            return {
                notes: getArchivedNotes(),
            }
        });
    }

    onArchiveNotesHandler(id) {
        unarchiveNote(id)

        this.setState(() => {
            return {
                notes: getArchivedNotes(),
            }
        });
    }

    onKeywordChangeHandler(keyword) {
        this.setState(() => {
          return {
            keyword,
          }
        });
    }

    render() {
        const notes = this.state.notes.filter((contact) => {
            return contact.title.toLowerCase().includes(
                this.state.keyword.toLowerCase()
            )
        })

        return(
            <>
            {
                notes === null ? (
                    <p className="notes-list__empty-message">Notes Not Found</p>
                ) : (
                    <>
                        <SearchBar keyword={this.state.keyword} keywordChange={this.onKeywordChangeHandler} />
                        <h1>Archive Notes</h1>
                        <List notes={notes} onDelete={this.onDeleteNotesHandler} onArchive={this.onArchiveNotesHandler} />
                        <Link to='/add'>
                            <button className='add-new-page__action'><FiPlusCircle /></button>
                        </Link>
                    </>
                )
            }
            </>
        )
    }
}

export default ArchiveNotes;