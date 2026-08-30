import { Link } from "react-router-dom";
import "./PageLayout.css";

function PageLayout({ title, subtitle, children }) {
  return (
    <div className="page">

      <header className="page-header">
        <Link to="/" className="page-logo">
          YAMAOU
        </Link>

        <div>
          <h1>{title}</h1>
          <p>{subtitle}</p>
        </div>
      </header>

      <main className="page-content">
        {children}
      </main>

    </div>
  );
}

export default PageLayout;