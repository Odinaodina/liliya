import { Route, Routes } from "react-router-dom";
import Home from "./pages/Home";
import Contact from "./components/Contacts/Contact";
import Skills from "./components/Skills/Skills";
import About from "./components/About/About";
import Projects from "./components/Projcects/Projects";

const App = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />}/>
        <Route path="/connect" element={<Contact/>}  />
        <Route path="/about" element={<About/>}  />
        <Route path="/skil" element={<Projects/>}  />
        <Route path="/projects" element={<Skills/>}  />
    </Routes>
  );
};

export default App;
