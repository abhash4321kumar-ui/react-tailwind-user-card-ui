import React from 'react'
import { createRoot } from "react-dom/client";
import App from "./App.jsx";


let mainroot = createRoot(document.querySelector('#root'))

mainroot.render(<App />)