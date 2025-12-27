import "./App.css";
import { NavLink, Routes, Route } from "react-router-dom";
import Gallery from "./Pages/Gallery";

function App() {
  return (
    <>
      <h1>Gallery Project</h1>

      <NavLink to="/gallery">Gallery</NavLink>

      <Routes>
        <Route path="/gallery" element={<Gallery />} />
      </Routes>
    </>
  );
}

export default App;
