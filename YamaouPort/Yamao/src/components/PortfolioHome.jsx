import { Link } from "react-router-dom";
import "./PortfolioHome.css";

function PortfolioHome() {
  return (
    <div className="portfolio">

      {/* TÍTULO */}
      <header className="portfolio-header">
        <h1>YAMAOU</h1>
        <p>PORTFOLIO / ART / WORLDBUILDING</p>
      </header>


      {/* CONTEÚDO PRINCIPAL */}
      <main className="portfolio-grid">

        {/* CONCEPTS */}
        <Link to="/concepts" className="portfolio-item concepts">
          <div className="image-placeholder">
            <img src="/images/thankusir.jpg" />
          </div>

          <div className="item-info">
            <h2>Concepts</h2>
            <p>Characters · Creatures · Ideas</p>
          </div>
        </Link>


        {/* DESIGN */}
        <Link to="/design" className="portfolio-item design">
          <div className="image-placeholder">
            <img src="/images/angelred.png" />
          </div>

          <div className="item-info">
            <h2>Design</h2>
            <p>Graphic Design · Visuals</p>
          </div>
        </Link>


        {/* LORE */}
        <Link to="/lore" className="portfolio-item lore">
          <div className="image-placeholder">
            <img src="/images/artejpeg.jpeg" />
          </div>

          <div className="item-info">
            <h2>Lore</h2>
            <p>Stories · Characters · History</p>
          </div>
        </Link>


        {/* WORLDBUILDING */}
        <Link to="/worldbuilding" className="portfolio-item worldbuilding">
          <div className="image-placeholder">
            <img src="/images/LOVE (1).png" />
          </div>

          <div className="item-info">
            <h2>Worldbuilding</h2>
            <p>Worlds · Places · Cultures</p>
          </div>
        </Link>


        {/* ABOUT */}
        <Link to="/about" className="portfolio-item about">
          <div className="image-placeholder">
            <img src="/images/sobremim.jpeg" />
          </div>

          <div className="item-info">
            <h2>About</h2>
            <p>About me · Contact</p>
          </div>
        </Link>

      </main>


      {/* FRASE */}
      <section className="portfolio-footer">
        <p>ART / DESIGN / WORLDS / STORIES</p>
      </section>

    </div>
  );
}

export default PortfolioHome;