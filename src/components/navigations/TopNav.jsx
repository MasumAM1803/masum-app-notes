import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { MdOutlineGTranslate } from "react-icons/md";
import { FaRegMoon, FaSun } from "react-icons/fa";
import { FiLogOut } from "react-icons/fi";
import AuthContext from "../../context/AuthContext";

function TopNav() {
    const { authedUser, setAuthedUser } = React.useContext(AuthContext);

    const navigate = useNavigate()

    const onLogoutHandle = () => {
        localStorage.removeItem('accessToken');
        setAuthedUser(null)
        navigate('/');
    }
    return (
        <>
            {
                authedUser ? (
                    <div className="navigation">
                        <ul>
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
                                <button onClick={onLogoutHandle}><FiLogOut />{authedUser.name}</button>
                            </li>
                        </ul>
                    </div>
                ) : (
                    <div className="navigation">
                        <ul>
                            <li>
                                <Link to="/">Login</Link>
                            </li>
                            <li>
                                <Link to="/register">Register</Link>
                            </li>
                        </ul>
                    </div>
                )
            }
        </>
    )
}

export default TopNav;