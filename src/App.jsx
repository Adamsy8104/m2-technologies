import './App.css'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Mission from './components/Mission'
import Services from './components/Services'
import Contact from './components/Contact'
import Footer from './components/Footer'

const divisions = [
  {
    icon: '✦',
    title: 'Artificial Intelligence',
    description: 'Intelligent systems, machine learning and automation.'
  },
  {
    icon: '</>',
    title: 'Software Engineering',
    description: 'Modern applications and innovative software solutions.'
  },
  {
    icon: '⌑',
    title: 'Cybersecurity',
    description: 'Digital security, privacy and protection.'
  },
  {
    icon: '🌐',
    title: 'Web Development',
    description: 'Responsive websites and powerful web experiences.'
  },
  {
    icon: '⚙',
    title: 'Robotics & IoT',
    description: 'Connected devices, embedded systems and intelligent machines.'
  },
  {
    icon: '◈',
    title: 'Research & Innovation',
    description: 'Exploring ideas and developing technologies for tomorrow.'
  }
]

function App() {
  return (
    <div className="app">

     {/* NAVIGATION */}
<Navbar />

    {/* HERO */}
<Hero />
       

      {/* ABOUT */}
<About />
      {/* MISSION */}
<Mission />

      {/* SERVICES */}
<Services divisions={divisions} />
    {/* CONTACT */}
<Contact />   


{/* FOOTER */}
<Footer />
       

    </div>
  )
}

export default App
