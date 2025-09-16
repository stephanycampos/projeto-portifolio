import Hero from "./components/hero";
import Projetos from "./components/projetos";
import Sobre from "./components/sobre";
import Contato from "./components/contato";
import "./App.css";

function App() {
  return (
    <div>
      {/* HEADER */}
      <header className="header">
        <h1>Stephany Campos</h1>
        <p>Desenvolvedora Front-End | Web</p>
        <nav>
          <a href="#projetos">Projetos</a>
          <a href="#sobre">Sobre</a>
          <a href="#contato">Contato</a>
        </nav>
      </header>

      {/* SEÇÕES */}
      <Hero />
      <Projetos />
      <Sobre />
      <Contato />

      {/* FOOTER */}
      <footer className="footer">
        &copy; 2025 Stephany Campos
      </footer>
    </div>
  );
}

export default App;
