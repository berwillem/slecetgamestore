import "./NavBar.css";
import logo from "../../assets/images/logo.avif";
import { FaFacebookF } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa";
import { FaSearch } from "react-icons/fa";
import { FaUserCircle } from "react-icons/fa";
import { IoBag } from "react-icons/io5";
export default function NavBar() {
  return (
    <div className="navbar">
      <div className="nav-top">
        <ul>
          <li>Accueil</li>
          <li>Consoles</li>
          <li>Jeux</li>
          <li>Cartes Prepayées</li>
          <li>Accessoires</li>
          <li>Goodies</li>
          <li>Promotions</li>
        </ul>
      </div>
      <div className="nav-bottom">
        <div className="logo-group">
          <img src={logo} alt="logo" />
          <div className="logo-text">
            <h2>
              SELECT <span>GAME</span> STORE
            </h2>
          </div>
          <div className="socials">
            <FaFacebookF size={20} />
            <FaInstagram size={20} />
          </div>
          <div className="search">
            <input type="text" placeholder="Rechercher ..." />
            <FaSearch size={15} className="search-icon" />
          </div>
        </div>

        <div className="login-group">
          <div className="login-icon">
            <h2>connexion</h2>
            <FaUserCircle size={20} className="user-icon" />
            <IoBag size={35}  className="bag-icon"/>
          </div>
        </div>
      </div>
    </div>
  );
}
