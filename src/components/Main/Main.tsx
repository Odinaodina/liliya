import "./Main.scss";
import login from "../../assets/assets/images/Login.png";
import cv from "../../assets/assets/images/cv_tohirovna_odina.pdf"
import { TypingText } from "../animate-ui/primitives/texts/typing";
const Main = () => {
  return (
    <div className="main">
      <div className="container">
        <div className="main_inner">
          <div className="mana">
            <div className="ass">
              <button className="btncha">
                Tohirovna Odina
                <a href={cv} download>
                  <button>Install CV</button>
                </a>
                <img width={20} height={20} src={login} alt="" />
              </button>
            </div>
            <p className="main_inner_title">
              <TypingText text="FRONT-END" />
               <br />{" "}
              <p className="main_inner_title_s">DEVELOPER</p>{" "}
            </p>
            <p className="main_inner_title_text">
              Assalomu alekum This is my portfolio keep going
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Main;
