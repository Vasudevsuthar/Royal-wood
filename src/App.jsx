import { Routes, Route } from "react-router-dom";
import Home from "./component/Home";
import Projects from "./component/projects/Projects";
import OurServices from "./component/ourServices/OurServices";
import Design from "./component/design/design";
import Reviews from "./component/review/Reviews";
import ChatButton from "./component/chatButton/ChatButton"

function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/services" element={<OurServices />} />
        <Route path="/design" element={<Design />} />
        <Route path="/reviews" element={<Reviews />} />
      </Routes>
      <ChatButton />
    </>
  );
}

export default App;
