import { styled } from 'styled-system/jsx'
import Hero from './components/Hero'

const App = () => {
  return (
    <styled.div display="flex" flexDirection="column" alignItems="center">
      <Hero />
    </styled.div>
  )
}

export default App
