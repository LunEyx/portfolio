import { styled } from 'styled-system/jsx'
import Badge from '@/components/ui/badge/Badge'

const Hero = () => {
  return (
    <styled.div
      width="100vw"
      height="100vh"
      display="flex"
      flexDirection="column"
      justifyContent="center"
      alignItems="center"
    >
      <Badge colorPalette="blue" variant="outline">
        AVAILABLE FOR NEW OPPORTUNITIES
      </Badge>
      <styled.h1 fontSize="clamp(3rem, 10vw, 9rem)" textAlign="center">
        Hello World! I'm Jerry
      </styled.h1>
      <styled.h1 color="fg.subtle">
        {'<'}Full-Stack Developer{' />'}
      </styled.h1>
      <styled.div display="flex" gap={2} pt="4" flexWrap="wrap" justifyContent="center">
        <Badge colorPalette="fuchsia">UI / UX</Badge>
        <Badge colorPalette="violet">Frontend</Badge>
        <Badge colorPalette="purple">Backend</Badge>
        <Badge colorPalette="indigo">Cloud Computing</Badge>
        <Badge colorPalette="blue">Database</Badge>
        <Badge colorPalette="sky">Software Architecture</Badge>
        <Badge colorPalette="cyan">Blockchain</Badge>
        <Badge colorPalette="teal">AI / Machine Learning</Badge>
      </styled.div>
    </styled.div>
  )
}

export default Hero
