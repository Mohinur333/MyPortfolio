import React from 'react'

import sheatIcon from '/public/images/sheat.png'
// import gameIcon from '/public/images/game.png'
// import listIcon from '/public/images/list.png'
// import porIcon from '/public/images/por.png'
// import shopIcon from '/public/images/shop.png'
// import siteIcon from '/public/images/site.png'
// import rouIcon from '/public/images/router.png'
import { useTranslation } from 'react-i18next'
import { useState } from 'react'
import { useEffect } from 'react'
    
const MyProjects = () => {
    const {t, i18n} = useTranslation()
    const [getApi, setGetApi] = useState([])

    useEffect(() => {
     fetch('https://api.github.com/users/Mohinur333/repos')
     .then(res => res.json())
     .then(data => setGetApi(data))
    }, [])

    const selectedProjects = [
        "react-shop",
        'react-router',
        "PortfolioProjectWebsite",
        "table.update",
        "todolist",
        "MyPortfolio"
        
    ]
    
    return(
    <>
<section id="projects">
    <div className="headerlike"></div>
    
    
<div className="projects__boxtitle">
        <h3 className="projects__title">{t('myProjects')}</h3>
        <img src={sheatIcon} alt="" className="img1" />
    </div>
    
    <div className="projects__box">
        
      {getApi.filter(getApi => selectedProjects.includes(getApi.name)).map((get) => (
        <div className="projects__cards" 
        key={get.id}
        >
            <div className="projects__cards-box">
                <div className="projects__cards-info">
        <h3 className="projects__cards-title">{get.name}</h3>
        <p className="projects__cards-text">{get.description}</p>
        </div>
        <a href={get.html_url} className="projects__cards-link">
        <button className="projects__cards-btn">{t('seeDemo')}</button>
        </a>
        </div>
    </div>
        ))}
        </div>
        
</section>
    </>
)
}

export default MyProjects