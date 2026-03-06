import SplashCursor from "../../Animation/SplashCursor";
import Header from "../Header/Header";
import "./About.scss"
import rasm from "../../assets/assets/images/rasm.jpg"
import { TypingText } from "../animate-ui/primitives/texts/typing";
const About = () => {
  return (
    <>
      <SplashCursor />
      <Header />
      <div className="about">
        <div className="container">
          <div className="about_inner">
            <img width={1000} src={rasm} alt="" />
            <div className="aboutcha">
              <h2><TypingText text={"Tohirovna Odina"} /></h2>
              <p>
                Assalomu alekum Man 16 yoshdaman va hozirda WEB DESIGNER va
                FRONT END developer man.
              </p>
              <div>
                <a href="https://t.me/Tohirovna2_571" target="_blank" ><button className="buttoncha" >Telegram Channel</button></a>
                <a href="https://www.instagram.com/tohirovna_odina/" target="_blank" ><button className="instagramm">Instagram Profile</button></a>
              </div>
            </div>
            <p></p>
          </div>
        </div>
      </div>
    </>
  );
};

export default About;
