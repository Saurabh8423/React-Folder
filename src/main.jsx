import React from "react";
import ReactDom from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import "./App.css";

//Context
import UserContextProvider from "./Context/UserContextProvider.jsx";

//Redux
import { Provider } from "react-redux";
import { store } from "./Redux/Store/store.js";

ReactDom.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <UserContextProvider>
      <Provider store={store}>
        <App />
      </Provider>
    </UserContextProvider>
  </React.StrictMode>
);
