import SplashCursor from '../../Animation/SplashCursor'
import Header from '../Header/Header'
import "./Projects.scss"

import html from "../../assets/assets/images/html.png"
import css from "../../assets/assets/images/css.png"
import js from "../../assets/assets/images/js.png"
import react from "../../assets/assets/images/react.png"
import github from "../../assets/assets/images/github.png"
import node from "../../assets/assets/images/node.png"
import tailwind from "../../assets/assets/images/tailwind.png"
import next from "../../assets/assets/images/nextjs.png"
import bootstrap from "../../assets/assets/images/bootstrap.png"
import typescript from "../../assets/assets/images/type.png"
import { TypingText } from '../animate-ui/primitives/texts/typing'
const Projects = () => {
  const frameworks = [
    { name: "html", pic: html },
    { name: "css", pic: css },
    { name: "js", pic: js },
    { name: "react", pic: react },
    { name: "github", pic: github },
    { name: "node", pic: node },
    { name: "tailwind", pic: tailwind },
    { name: "next", pic: next },
    { name: "bootstrap", pic: bootstrap },
    { name: "typescript", pic: typescript },
  ]
  return (
    <>
      <SplashCursor />
      <Header />
      <div className="skil">
        <div className="container">
          <div className="skil_inner">
            <div className="sdvds">
              {frameworks.map((item, index) => (
                <div className='box' key={index}>
                  <img width={30} src={item.pic} alt={item.name} />
                  <TypingText text={item.name}  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default Projects
