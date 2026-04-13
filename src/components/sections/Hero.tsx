import { motion } from 'motion/react'
import { styled } from 'styled-system/jsx'
import Badge from '@/components/ui/badge/Badge'
import TypeWriter from '../ui/TypeWriter'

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
      <styled.div display="flex" alignItems="end">
        <styled.h3 color="fg.primary">
          <TypeWriter texts={['Frontend', 'Full-Stack', 'DevOps', 'Blockchain']} />
        </styled.h3>

        <styled.h3 color="fg.primary">
          <motion.span
            style={{ fontSize: '1.2em' }}
            animate={{ opacity: [1, 0, 1], transition: { duration: 0.5, repeat: Infinity, ease: 'linear' } }}
          >
            |
          </motion.span>
        </styled.h3>
        <styled.h3 color="fg">&nbsp;Developer</styled.h3>
      </styled.div>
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
