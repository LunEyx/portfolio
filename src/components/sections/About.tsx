import { ark } from '@ark-ui/react/factory'
import { motion } from 'motion/react'
import { styled } from 'styled-system/jsx'
import Heading from '@/components/ui/Heading'
import { cva } from 'styled-system/css'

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
      <styled.div
        display="flex"
        justifyContent="center"
        alignItems="center"
        position="relative"
        bgColor="#212121"
        border="1px solid #454545"
        boxShadow="0px 0px rgba(0, 0, 0, 0.7), 0 0 1px rgba(255, 255, 255, 0.1)"
        borderRadius="18px 18px 0 0"
        p={2}
      >
        <styled.div display="flex" gap={2} position="absolute" left={3}>
          <styled.div w="1rem" h="1rem" bgColor="#FF5F56" borderRadius="full" />
          <styled.div w="1rem" h="1rem" bgColor="#FFBD1E" borderRadius="full" />
          <styled.div w="1rem" h="1rem" bgColor="#27C93F" borderRadius="full" />
        </styled.div>
        <styled.div fontSize={{ base: 'sm', md: 'md' }}>Jerry@Sydney:~/portfolio</styled.div>
      </styled.div>
      <styled.div border="1px solid #454545" borderRadius="0 0 18px 18px" p={8}>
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
          <ColorSpan variant="hobby">puzzling</ColorSpan>—basically anything that involves a bit of strategy or hands-on
          creativity. For me, software development is just another way to channel that drive to build and solve things.
          <motion.span
            animate={{
              opacity: [0, 0, 1, 1],
              transition: { duration: 1, times: [0, 0.5, 0.5, 1], repeat: Infinity, ease: 'anticipate' },
            }}
          >
            _
          </motion.span>
        </div>
      </styled.div>
    </styled.div>
  )
}

export default About
