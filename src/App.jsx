import AboutMe from './components/AboutMe'
import Contacts from './components/Contacts'
import Header from './components/Header'
import Main from './components/Main'
import Skills from './components/Skills'
import MyProjects from './components/MyProjects'
import { useEffect, useState } from 'react'
import Loader from './components/Loader'

function App() {
 const [loader, setLoader] = useState(true)
const [theme, setTheme] = useState('dark')

useEffect(() => {
  const timer = setTimeout(() => {
    setLoader(false)
  }, 1500) 

  return () => clearTimeout(timer)
}, [])

if (loader) {
  return <Loader/>
}

  return (
    <>
    <div className={`app ${theme}`}>
     <Header theme={theme} setTheme={setTheme}/>
     <main className="main">
    <Main/>
     <AboutMe/>
     <Skills/>
     <MyProjects/>
     </main>
     <Contacts/>
     </div>
    </>
  )
}

export default App
