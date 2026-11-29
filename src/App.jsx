import { BrowserRouter, Routes, Route } from "react-router";

import PreviewPage from "./pages/PreviewPage.jsx";
import Videos from "./pages/Videos.jsx";
import FruitPage from "./pages/FruitPage.jsx";


/**
 * The routes of the application.
 * 
 * All pages are routed through App
 * 
 * @returns {JSX.Element}
 */
function App() {
  
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="videos/:videoPath" element={<PreviewPage />} />
          <Route path="videos" element={<Videos />} />
          <Route path="failure" element={<PreviewPage videoPath={"null"} />} />
          <Route path="fruit" element={<FruitPage />} />
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
