import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import "@maxhub/max-ui/dist/styles.css";
import { MaxUI } from "@maxhub/max-ui";
import MainPage from "./pages/MainPage";


const App = () => {
  return (
    <MaxUI>
      <Router>
        <Routes>
          <Route path="/" element={<MainPage />} />
         </Routes>
      </Router>
    </MaxUI>
  );
};

export default App;
