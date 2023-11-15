import React from "react";
import { Link } from "react-router-dom";
import { MdOutlineGTranslate } from "react-icons/md";
import { FaRegMoon, FaSun } from "react-icons/fa";
import { FiLogOut } from "react-icons/fi";

function TopNav() {
    return (
        <div className="navigation">
            <ul>
                <li>
                    <Link to="/">Notes App</Link>
                </li>
                <li>
                    <Link to="/notes/archived">Archived</Link>
                </li>
                <li>
                    <button><MdOutlineGTranslate /></button>
                </li>
                <li>
                    <button><FaRegMoon /></button>
                </li>
                <li>
                    <button><FiLogOut />Name</button>
                </li>
            </ul>
        </div>
    )
}

export default TopNav;