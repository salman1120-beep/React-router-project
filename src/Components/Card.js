import React from "react";
import { useSelector,useDispatch } from "react-redux";
import { useParams,useNavigate } from "react-router-dom";
import { deleteCard } from "../Actions/CardActions";

const Card = ()=>{
    const {user} = useParams()
    const cards = useSelector((state)=> state.card.find(card => card.name === user))
    const dispatch = useDispatch()
    const navigate = useNavigate()
    if (!cards) {
        return null; 
    }
    const onButtonClick = () => {
        dispatch(deleteCard(cards.id))
        navigate('/Contact')
    }
    return(
        <div 
            className="ui raised very padded text container segment"
            style={{marginTop:'80px'}}
            key={cards.id}
        >
            <h3 className="ui header">{cards.name}</h3>
            <p>{cards.body}</p>
            <button className="ui primary right floated button" onClick={onButtonClick}>Delete</button>
        </div>
    )
}

export default Card