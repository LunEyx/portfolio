import { ark } from '@ark-ui/react/factory'
import { motion } from 'motion/react'
import { styled } from 'styled-system/jsx'
import Heading from '@/components/ui/Heading'
import { cva } from 'styled-system/css'
import TerminalCard from '../ui/TerminalCard'

const spanStyle = cva({
  variants: {
    variant: {
      tech: { color: '#7dcfff' },
      location: { color: '#ff9e64' },
      hobby: { color: '#9ece6a' },
      muted: { color: '#565f89' },
    },
  },
})

const ColorSpan = styled(ark.span, spanStyle)

const About = () => {
  return (
    <styled.div display="flex" flexDir="column">
      <span>
        <Heading>About Me</Heading>
      </span>
      <TerminalCard title="Jerry@Sydney:~/portfolio">
        <div className="terminal-prompt">
          <styled.span color="#7aa2f7">&nbsp; Jerry ░▒▓ …/portfolio $</styled.span>
          <styled.span color="fg.subtle" marginLeft="8px">
            cat about-me.md
          </styled.span>
        </div>
        <div>
          I’m a web developer originally from <ColorSpan variant="location">Hong Kong</ColorSpan>, now based in{' '}
          <ColorSpan variant="location">Sydney</ColorSpan>. I have four years of experience building for the web,
          primarily working with <ColorSpan variant="tech">React</ColorSpan>,{' '}
          <ColorSpan variant="tech">TypeScript</ColorSpan>, and <ColorSpan variant="tech">Node.js</ColorSpan>. I’m one
          of those people who actually enjoys the "hard parts" of coding -- I love diving into complex technical
          challenges and leveraging <ColorSpan variant="tech">AI assistance</ColorSpan> to streamline my workflow and
          explore new technologies faster. To me, staying on the cutting edge is what keeps the job fun.
        </div>
        <br />
        <div>
          Outside of work, that same curiosity follows me home. I spend a lot of my time{' '}
          <ColorSpan variant="hobby">gaming</ColorSpan>, <ColorSpan variant="hobby">crafting</ColorSpan>, and{' '}
          <ColorSpan variant="hobby">puzzling</ColorSpan> -— basically anything that involves a bit of strategy or
          hands-on creativity. For me, software development is just another way to channel that drive to build and solve
          things.
          <motion.span
            animate={{
              opacity: [0, 0, 1, 1],
              transition: { duration: 1, times: [0, 0.5, 0.5, 1], repeat: Infinity, ease: 'anticipate' },
            }}
          >
            _
          </motion.span>
        </div>
      </TerminalCard>
    </styled.div>
  )
}

export default About
