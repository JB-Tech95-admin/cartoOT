import Observatoire from "../assets/images/1631374319530.jpeg";
import Oatf from "../assets/images/oatf.jpg";
import PNUD from "../assets/images/Logo-PNUD.webp";
import Univ from "../assets/images/univ.png";

export const Header = () => (
  <header className="modern-header">
    <div className="header-left">
      <div className="logo-section">
        <img src={Observatoire} alt="Observatoire" className="header-logo" />
        <div className="title-section">
          <h1>CARTE URBANISME</h1>
          <span className="subtitle">Fianarantsoa</span>
        </div>
      </div>
    </div>
    <div className="header-right">
      <img src={PNUD} alt="Pnud" className="logo-pnud" />
      <img src={Univ} alt="univ" className="Universite" />
      <img src={Oatf} alt="User" className="user-avatar" />
    </div>
  </header>
);