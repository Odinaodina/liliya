import "./Footer.scss"
import logo from "../../assets/assets/images/oD.svg";
import group from "../../assets/assets/images/group (4).png";

const Footer = () => {
  return (
    <div className="footer" >
      <div className="container">
        <div className="footer_inner">
          <div className="footer_inner_first">
            <div>
              <img src={logo} alt="" />
            <p>Front-end developer | Web designer | .....</p>
            </div>
            <div className="footer_inner_first_sec">
              <div>
                <p className="footer_inner_first_sec_text">Business areas</p>
                <p>Front-end</p>
                <p>Web designing</p>
                <p>Teacher</p>
                <p>Youtuber</p>
              </div>
              <div>
                <p className="footer_inner_first_sec_text">Pages</p>
                <p>About me</p>
                <p>Images</p>
                <p>Contact</p>
                <p>Blog</p>
                <p>Portfolio for each skill</p>
              </div>
            </div>
          </div>

          <div className="footer_inner_second">
            <div>
              <p>Subscribe to our portfolio and watch blog live chats</p>
              <p>Read all things that i did</p>
            </div>
            <div>
              <label htmlFor="">
                <input placeholder="Open to work with you..." type="text" />
                <button className="uttoncha" ><img src={group} alt="" /></button>
              </label>
            </div>
          </div>

          <div className="footer_inner_third">
            <p>By TohirovnaOdina 2025@</p>
            <button><a href="https://t.me/Tohirovna2_571">Telegram Channel</a></button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Footer
