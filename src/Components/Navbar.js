import React, { useEffect } from "react";
import { Link,NavLink, useNavigate } from "react-router-dom";

const Navbar = ()=>{
    {/*PROGRAMMABLE REDIRECT*/}
    const navigate = useNavigate();
    useEffect(()=>{
        const timer = setTimeout(()=>{
            navigate('/Contact')
        },10000)
        return () => clearTimeout(timer)
    },[navigate])
    return(
        <nav className="ui raised very padded segment">
            <a className="ui teal inverted segment">Gloria</a>
            <div className="ui right floated header">
                <button className="ui button"><NavLink to="/">Home</NavLink></button>
                <button className="ui button"><NavLink to="/About">About</NavLink></button>
                <button className="ui button"><NavLink to="/Contact">Contact</NavLink></button>
                <button className="ui button"><NavLink to="/Modal">Modal</NavLink></button>
                <button className="ui button"><NavLink to="/ReduxData">Redux</NavLink></button>
                <button className="ui button"><NavLink to="/UsersFromAPI">API Users</NavLink></button>
                {/*NavLink actuallly works the same as Link, but it just adds a class "active"
                to the tag which can be further used for CSS*/}
            </div>
        </nav>
    )
}
export default Navbar