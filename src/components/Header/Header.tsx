import { Link } from "react-router-dom";
import logo from "../../assets/assets/images/oD.svg";
import "./Header.scss";
const Header = () => {
  const links = [
    { name: "About me", link:"/about" },
    { name: "Skills", link:"/skil" },
    { name: "Projects", link:"/projects" },
  ];
  return (
    <div className="header">
      <div className="container">
        <div className="header_inner">
          <Link to={"/"}><img src={logo} alt="" /></Link>
         
            <ul className="header_inner_list">
            {links.map((link) => (
              <li><button><Link to={link.link} >{link.name}</Link> </button></li>
            ))}
          </ul>
          <button className="header_inner_button" ><Link to={"/connect"}>Connect</Link></button>
       
        </div>
      </div>
    </div>
  );
};

export default Header;
