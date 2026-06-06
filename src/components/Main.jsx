import { t } from 'i18next'
import React from 'react'
import { useTranslation } from 'react-i18next'


const Main = () => {
    const scroll = (id) => {
        document.getElementById(id)?.scrollIntoView({behavior: "smooth"})
    }
    const {t, i18n} = useTranslation()
return(
    <>
    <main className="intro">
        <div className="intro__overlay"></div>
        <div className="intro__lights">
           <div className="intro__lights-lamp"></div>
           <div className="intro__lights-lamp"></div>
           <div className="intro__lights-lamp"></div>
           <div className="intro__lights-lamp"></div>
        </div>
<section className="intro__main">
<div className="intro__box">
    <h1 className="intro__title">{t('welcome')}</h1>
    <p className="intro__text">{t('profession')}</p>
    <div className="intro__buttons">
    <button 
    onClick={() => scroll("projects")}
    className="intro__btn">{t('seeWorks')}</button>
    <button
    onClick={() => scroll("cont")}
     className="intro__btn">{t('contactMe')}</button>
    </div>
   </div>
</section>
</main>
    </>
)
}

export default Main