import googleIcon from "../../assets/assets/images/google.png";
import telegram from "../../assets/assets/images/Telegram App.png";
import instagram from "../../assets/assets/images/instagram.png";
import linkedin from "../../assets/assets/images/linkedin.png";
import github from "../../assets/assets/images/github.png";
import x from "../../assets/assets/images/x.png";
import logos from "../../assets/assets/images/logos.png";

import "./Contact.scss";
import SplashCursor from "../../Animation/SplashCursor";
import Header from "../Header/Header";
import { TypingText } from "../animate-ui/primitives/texts/typing";


const Contact = () => {
  const links = [
    {
      img:  googleIcon ,
      name: "nezuko.chan1198@gmail.com",
      link: "nezuko.chan1198@gmail.com",
    },
    {
      img:  telegram ,
      name: "@tohirovna_odina",
      link: "@tohirovna_odina",
    },
    {
      img:  instagram ,
      name: "tohirovna_odina",
      link: "https://www.instagram.com/tohirovna_odina?igsh=am5peWg0ZHpsbTZv&utm_source=qr",
    },
    {
      img:  linkedin ,
      name: "odina javliyeva",
      link: "https://www.linkedin.com/in/odina-javliyeva-229143394?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=ios_app",
    },
    {
      img: x ,
      name: "Odina",
      link: "https://x.com/odinatohirovna?s=21",
    },
    {
      img:  github,
      name: "Tohirovna Odina",
      link: "https://github.com/Odinaodina",
    },
  ];
  return (
    <div className="contact">
      <div className="container">
          <SplashCursor />
    <Header/>
        <div className="contact_inner">
          <div className="contact_inner_first">
            <div>
              {links.map((link) => (
                <div className="contact_inner_first_logos">
                  <a className="contact_inner_first_logos_links" href={link.link}>
                    <img src={link.img} alt="" />
                       <TypingText text={link.name} />
                  </a>
                </div>
              ))}
            </div>
          </div>
          <div className="contact_inner_second">
          <img src={logos} alt="" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
