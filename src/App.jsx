import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";

import Home from "./pages/Home";
import CategoryMeals from "./pages/CategoryMeals";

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
