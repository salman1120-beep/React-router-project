import React from "react";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";

const ReduxData = ()=>{
    const cards = useSelector((state)=>state.card)
    {/*the useSelecter() connects you to the redux store and lets you take data from the official state*/}
    return(
        <div>
            {
                cards.map(card =>{
                    return(
                        <div 
                            className="ui raised very padded text container segment"
                            style={{marginTop:'80px'}}
                            key={card.id}
                        >
                            <Link to={`/${card.name}`} className="ui header">{card.name}</Link>
                            <p>{card.body}</p>
                        </div>
                    )
                })
            }
        </div>
    )
}

export default ReduxData