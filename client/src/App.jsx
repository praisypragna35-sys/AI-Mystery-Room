import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import CreateMystery from "./pages/CreateMystery";
import Investigation from "./pages/Investigation";
import Results from "./pages/Results";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/create" element={<CreateMystery />} />
        <Route
              path="/investigation/:id"
              element={<Investigation />}
        />
        <Route path="/result/:id" element={<Results />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;