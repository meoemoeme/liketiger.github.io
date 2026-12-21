import { render } from "@solidjs/web";
import App from "./App.jsx";
import "./styles.css";

const root = document.getElementById("root");
if (!root) throw new Error('Root element "#root" was not found.');
render(() => <App />, root);
