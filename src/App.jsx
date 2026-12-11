import { BrowserRouter } from "react-router-dom";

import Navbar from "./components/Navbar";
import Rotas from "./routes/Rotas";
import "./App.css";

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <main>
        <Rotas />
      </main>
    </BrowserRouter>
  );
}

export default App;
