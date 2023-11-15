import React from "react";
import List from "../components/List";
import SearchBar from "../components/SearchBar";
import { getAllNotes, deleteNote, archiveNote, unarchiveNote } from "../utils/local-data";
import { FiPlusCircle } from 'react-icons/fi';
import { Link } from 'react-router-dom';

class Home extends React.Component {
    constructor(props) {
        super(props)
        this.state = {
            notes: getAllNotes(),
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
                notes: getAllNotes(),
            }
        });
    }

    onArchiveNotesHandler(id, archived) {
        archived ? unarchiveNote(id) : archiveNote(id);

        this.setState(() => {
            return {
                notes: getAllNotes(),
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
                        <h1>All Notes</h1>
                        <List path='home' notes={notes} onDelete={this.onDeleteNotesHandler} onArchive={this.onArchiveNotesHandler} />
                    </>
                )
            }
                <Link to='/add'>
                    <button className='add-new-page__action'><FiPlusCircle /></button>
                </Link>
            </>
        )
    }
}

export default Home;