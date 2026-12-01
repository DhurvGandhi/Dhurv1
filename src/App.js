import './App.css';
import Footer from './Components/Footer.jsx';
import Header from './Components/Header.jsx';
import Home from './Pages/Home.jsx';
import About from './Pages/About.jsx';
import './Pages/About.css'

function App() {
  return (
    <div className="App">
      <Header />
        <Home />
        <About />
      <Footer />
    </div>
  );
}

export default App;
