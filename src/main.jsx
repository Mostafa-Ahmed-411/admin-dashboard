import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
/* import components */
import "./index.css";
import App from "./App.jsx";
/* import context */
import { ThemeContextProvider } from "./context/ThemeContext.jsx";

function Root() {
  return (
    <ThemeContextProvider>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </ThemeContextProvider>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<Root />);
