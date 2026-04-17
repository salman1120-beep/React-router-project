import React from "react";
import Navbar from "./Components/Navbar";
import { BrowserRouter,Route, Routes } from "react-router-dom";
import Home from "./Components/Home";
import About from "./Components/About";
import Contact from "./Components/Contact";
import Card from "./Components/Card";
import Modal from "./Components/Modal";
import ReduxData from "./Components/ReduxData";
import UsersFromAPI from "./Components/UsersFromAPI";

const App =()=>{
    return(
        <BrowserRouter>
            <div>
                <Navbar/>
                <Routes>{/*in reat v6, all routes are wrapped under the <routes tag>*/}
                    <Route exact path="/" Component={Home} />
                    <Route path="/About" Component={About} />
                    <Route path="/Contact" Component={Contact} />
                    <Route path="/:user"  Component={Card}/>
                    <Route path="/Modal" Component={Modal}/>
                    <Route path="/ReduxData" Component={ReduxData}/>
                    <Route path="/UsersFromAPI" Component={UsersFromAPI}/>
                </Routes>
            </div>
        </BrowserRouter>
    )
}
export default App