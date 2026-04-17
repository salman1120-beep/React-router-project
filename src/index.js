import React from "react";
import { createRoot } from "react-dom/client";
import App from "./App";
import { createStore,applyMiddleware } from "redux";
import { Provider } from "react-redux";
import RootReducer from "./Reducers/RootReducer";
import { thunk } from "redux-thunk";

const store = createStore(RootReducer,applyMiddleware(thunk));
const root = createRoot(document.querySelector('#root'))
root.render(
    <Provider store={store}>
        <App />
    </Provider>
)