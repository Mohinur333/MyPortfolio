import React from 'react'
import penIcon from '/public/images/pen.png'
import meIcon from '/public/images/me.jpg'
import { useTranslation } from 'react-i18next'

const AboutMe = () => {
    const {t, i18n} = useTranslation()
return(
    <>
<sectoin id="about">
           
    <div className="container">
        <div className="about__box">
            <div className="about__right">
                <div className="about__together">
                <h2 className="about__title">{t('aboutMe')}</h2>
                <img src={penIcon} alt="" className="img1" />
                </div>
                <p className="about__text">{t('intro')}</p>
                <p className="about__text2">{t('description')}</p>
            </div>
            <div className="about__left">
             <img src={meIcon} alt="" className="about__img3" />
            </div>
        </div>
    </div>
</sectoin>
    </>
)
}

export default AboutMe