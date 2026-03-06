import SplashCursor from "../../Animation/SplashCursor";
import img from "../../assets//assets/images/img.png"
import Header from "../Header/Header";
const Skills = () => {
  return (
    <>
      <SplashCursor />
      <Header />
      <section className="wrapper">
        <div className="texts">
          <p className="wrapper-text1">Developer , Designer , Model</p>
          <p className="wrapper-text2">Tap this cards and you can see portfolio for each one</p>
        </div>
        <div className="card">
          <div className="card__image">
            <img src={img} alt="" />
            <div className="image-text">
              <h2>FRONT-END DEVELOPER</h2>
              <button className="btn white">See portfolio</button>
            </div>
          </div>

          <div className="card__content">
            <h3>2+ WORK YEARS</h3>
            <p>
              Assalomu alaykum Hello My name is Odina, I am Front-end developer.
              This is my portfolio I will share news and you can find everything about me.
            </p>
            <div className="buttons">
              <button className="btn gradient">Hire</button>
              <button className="btn dark">Projects</button>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="card__image">
            <img src={img} alt="" />
            <div className="image-text">
              <h2>WEB DESIGNER</h2>
              <button className="btn white">See portfolio</button>
            </div>
          </div>

          <div className="card__content">
            <h3>2+ WORK YEARS</h3>
            <p>
              Assalomu alaykum Hello My name is Odina, I am Front-end developer.
              This is my portfolio I will share news and you can find everything about me.
            </p>
            <div className="buttons">
              <button className="btn gradient">Hire</button>
              <button className="btn dark">Projects</button>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="card__image">
            <img src={img} alt="" />
            <div className="image-text">
              <h2>3DSMAX & AUTOCAD</h2>
              <button className="btn white">See portfolio</button>
            </div>
          </div>

          <div className="card__content">
            <h3>2+ YEARS</h3>
            <p>
              Assalomu alaykum Hello My name is Odina, I am Front-end developer.
              This is my portfolio I will share news and you can find everything about me.
            </p>
            <div className="buttons">
              <button className="btn gradient">Hire</button>
              <button className="btn dark">Projects</button>
            </div>
          </div>
        </div>

      </section>
    </>
  )
};

export default Skills;
