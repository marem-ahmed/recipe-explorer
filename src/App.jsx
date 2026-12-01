import { Routes, Route } from "react-router-dom";

import Navbar from "./Components/Navbar";
import Home from "./pages/Home";

function App() {
  return (
    <>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />

        <Route path="/categories/:categoryName" element={<CategoryMeals />} />
      </Routes>
    </>
  );
}

export default App;
