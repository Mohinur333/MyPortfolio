import React from 'react'

import sunIcon from '/public/images/sun.png'
import moonIcon from '/public/images/moon.png'
import { useState } from 'react'
import { useTranslation } from 'react-i18next'


const Header = ({theme, setTheme}) => {
const [moon, setMoon] = useState(false);

const {t,i18n} = useTranslation()

const changeLanguage = () => {
const newLang = i18n.language === 'en' ? 'ru' : 'en'

i18n.changeLanguage(newLang)

document.documentElement.lang = newLang 
}

const changeTheme = () => {
    setMoon(!moon)
    setTheme(theme === 'light' ? 'dark' : 'light')
 }
 

return(
    <>
<header className="header">
        <nav className="header__nav">
            <div className="container">
                <div className="header__container">
                    <button className="header__lang" onClick={() => changeLanguage()}>
                        {i18n.language == 'en' ? 'EN' : 'RU'}
                        </button>
                    <ul className="header__list">
                        <li><a href="#about" className="header__link">{t('aboutMe')}</a></li>
                        <li><a href="#skills" className="header__link">{t('skills')}</a></li>
                        <li><a href="#projects" className="header__link">{t('myProjects')}</a></li>
                        <li><a href="#cont" className="header__link">{t('contacts')}</a></li>
                    </ul>
                    <button onClick={(changeTheme)} className="header__switch">             
<img src={theme === 'light'? sunIcon : moonIcon } alt="" className="header__img"/>
                    </button>
                </div>
            </div>
        </nav>
    </header>
    </>
)
}

export default Header