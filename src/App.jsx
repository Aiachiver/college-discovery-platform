import { BrowserRouter, Routes, Route } from "react-router-dom";
import Colleges from "./pages/Colleges";
import Compare from "./pages/Compare";
import CollegeDetails from "./pages/CollegeDetails";
import Navbar from "./components/Navbar";

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path="/" element={<Colleges />} />

        <Route
          path="/compare"
          element={<Compare />}
        />

        <Route
          path="/college/:id"
          element={<CollegeDetails />}
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;

