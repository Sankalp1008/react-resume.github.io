// import logo from './logo.svg';
import "./App.css";
import "./animations.css";
import Header from "./components/Header";
import About from "./components/About";
import Resume from "./components/Resume";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import Testimonials from "./components/Testimonials";
import DarkModeToggle from "./components/DarkModeToggle";
import useScrollAnimation from "./useScrollAnimation";

import resumeData from "./resumeData";
import Portfolio from "./components/Portfolio";

function App() {
  // Initialize scroll animations
  useScrollAnimation();

  return (
    // <div className="App">
    //   <header className="App-header">
    //     <img src={logo} className="App-logo" alt="logo" />
    //     <p>
    //       Edit <code>src/App.js</code> and save to reload.
    //     </p>
    //     <a
    //       className="App-link"
    //       href="https://reactjs.org"
    //       target="_blank"
    //       rel="noopener noreferrer"
    //     >
    //       Learn React
    //     </a>
    //   </header>
    // </div>
    <div className="App">
      <Header resumeData={resumeData} />

      <About resumeData={resumeData} />
      <Resume resumeData={resumeData} />
      <Portfolio />
      <Testimonials />
      <Contact resumeData={resumeData} />
      <Footer resumeData={resumeData} />

      <DarkModeToggle />
    </div>
  );
}

export default App;
