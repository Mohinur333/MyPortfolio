import React from 'react'
import hasIcon from '/public/images/hashtag.png'
import inIcon from '/public/images/insta.svg'
import gitIcon from '/public/images/git.svg'
import { useTranslation } from 'react-i18next'

const Contacts = () => {
    const {t, i18n} = useTranslation()
return(
    <>
<footer className="footer" id="cont">
    <div className="headerlike"></div>
    <div className="container">
        <div className="footer__box">
        <div className="footer__together">
                <h2 className="footer__title">{t('contacts')}</h2>
                <img src={hasIcon} alt="" className="img1" />
                </div>

                <div className="footer__bigbox">
            <div className="footer__contacts">
                <h3 className="footer__contacts-title">{t('call')}</h3>
               <a href="tel: +998946616231" className="footer__contacts-link">+(998) 94 661-26-31</a>
                <h3 className="footer__contacts-title">{t('write')}</h3>
                <a href="mailto:sotkaolka@gmail.com" className="footer__contacts-link">sotkaolka@gmail.com</a>
            </div>

            <div className="footer__extra">
            <h2 className="footer__extra-title">{t('findMe')}</h2>
           
                <a href="https://www.instagram.com/tetya_olya_2?igsh=MW1scGVpM2czZ2d2cA==" className="footer__extra-link">
                <img src={inIcon} alt="" className="footer__extra-img" />
                </a>
                <a href="https://github.com/Mohinur333" className="footer__extra-link">
                <img src={gitIcon} alt="" className="footer__extra-img2" />
                </a>
                
            </div>
            </div>
            </div>
    </div>
</footer>
    </>
)
}

export default Contacts