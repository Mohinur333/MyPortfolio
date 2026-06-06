import React from 'react'
import starIcon from '/public/images/star.png'
import { useTranslation } from 'react-i18next'

const skills = [
    {name: 'HTML', className: 'html', percent: 80},
    {name: 'CSS&SCSS', className: 'css', percent: 70},
    {name: 'GIT', className: 'git', percent: 60},
    {name: 'REACT', className: 'react', percent: 50},
    {name: 'JavaScript', className: 'javascript', percent: 60},
    {name: 'FIGMA', className: 'figma', percent: 50},
];
const Skills = () => {
  const {t, i18n} = useTranslation()
return(
    <>
<section id="skills">
    <div className="headerlike"></div>
    <div className="skills__box">
        <div className="skills__titleBox">
<h2 className="skills__title">{t('myS')}</h2>
<img src={starIcon} alt="" className="img1" />
</div>

<div className="skills__wrapper">
  {skills.map((skill) => (
    <div className="skills__circles" key={skill.name}>

      <div className="skills__circles-outer">
        <div className="skills__circles-inner">

          <div className="number">
            <h3 className="skills__circles-title">{skill.percent}%</h3>
            <p className="skills__circles-text">{skill.name}</p>
          </div>

        </div>
      </div>

      <svg
        xmlns="http://www.w3.org/2000/svg"
        version="1.1"
        width="160px"
        height="160px"
      >
        <defs>
          <linearGradient id="GradientColor">
            <stop offset="0%" stopColor="#e91e63" />
            <stop offset="100%" stopColor="#673ab7" />
          </linearGradient>
        </defs>

        <circle
          cx="80"
          cy="80"
          r="70"
          strokeLinecap="round"
          className={skill.className}
          style={{
            '--offset': 440 * (1 - skill.percent / 100)
          }}
        />
      </svg>

    </div>
  ))}
</div>
    </div>
</section>
    </>
)
}

export default Skills