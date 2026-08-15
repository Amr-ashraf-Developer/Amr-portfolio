import { BrowserRouter } from "react-router-dom";
import ReactDOM from "react-dom/client";
import App from "./App";
import { LanguageProvider } from "./context/LanguageContext";
import "./index.css";
ReactDOM.createRoot(document.getElementById("root")).render(<BrowserRouter><LanguageProvider><App /></LanguageProvider></BrowserRouter>);