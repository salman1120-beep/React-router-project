import React,{useEffect} from "react";
import { useDispatch,useSelector } from "react-redux";
import { fetchUsers } from "../Actions/CardActions";
import { Link } from "react-router-dom";

const UsersFromAPI = ()=>{
    const dispatch = useDispatch()
    const usersFromAPI = useSelector((state)=> state.users)
    useEffect(()=>{
        dispatch(fetchUsers())
    },[dispatch])
    return(
        <div>
            {
                usersFromAPI.map((user)=>{
                    return(
                        <div 
                            className="ui raised very padded text container segment"
                            style={{marginTop:'80px'}}
                            key={user.id}
                        >
                            <Link to={`/${user.name}`} className="ui header">{user.name}</Link>
                            <p>{user.email}</p>
                        </div>
                    )
                })
            }
        </div>
    )
}

export default UsersFromAPI