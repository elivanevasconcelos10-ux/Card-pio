
import fachada from "../assets/produtos/cafe-dev.png";

function Header() {
  return (
    <header className="header-cafe">
      <img
        src={fachada}
        alt="Logo do Café do Dev"
        className="banner-cafe"
      />
    </header>
  );
}

export default Header;
