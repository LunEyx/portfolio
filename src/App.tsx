import { styled } from 'styled-system/jsx'
import Hero from '@/components/sections/Hero'
import About from '@/components/sections/About'
import Skill from '@/components/sections/Skill'
import WorkExperience from './components/sections/WorkExperience'
import Project from './components/sections/Project'
import Education from './components/sections/Education'
import Footer from './components/sections/Footer'

const App = () => {
  return (
    <styled.div display="flex" flexDirection="column" alignItems="center">
      <Hero />
      <styled.div width="full" maxWidth="breakpoint-lg" display="flex" flexDir="column" gap={64} p={8}>
        <About />
        <Skill />
        <WorkExperience />
        <Project />
        <Education />
        <Footer />
      </styled.div>
    </styled.div>
  )
}

export default App
