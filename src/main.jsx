import React from "react";
import ReactDOM from "react-dom/client";
import { Provider } from 'react-redux';
import { BrowserRouter } from "react-router-dom";
import App from "./App.jsx";


import "bootstrap/dist/css/bootstrap.min.css";
import "./assets/styles/style.css";
import "./assets/styles/typography.css";
import "./assets/styles/responsive.css";
import "./assets/styles/preloader.css";
import store from "./store/store.js";
import ScrollToTop from "./shared/components/ScrollToTop.jsx";


ReactDOM.createRoot(document.getElementById("root")).render(
  <>
     <Provider store={store}>
       <BrowserRouter>
       <ScrollToTop />
         <App />
       </BrowserRouter>
     </Provider>
  </>
);
