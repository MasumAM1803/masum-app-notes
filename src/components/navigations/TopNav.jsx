import React from "react";
import { Link } from "react-router-dom";

function TopNav() {
    return (
        <div className="navigation">
            <ul>
                <li>
                    <Link to="/">Home</Link>
                </li>
                <li>
                    <Link to="/active-notes">Active Notes</Link>
                </li>
                <li>
                    <Link to="/archive-notes">Archive Notes</Link>
                </li>
            </ul>
        </div>
    )
}

export default TopNav;