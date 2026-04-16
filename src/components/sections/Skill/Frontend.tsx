import { styled } from 'styled-system/jsx'
import LogoBadge from '@/components/ui/badge/LogoBadge'
import Card from '@/components/ui/Card'
import { SiReact, SiNextdotjs, SiRedux, SiTailwindcss } from 'react-icons/si'

const Frontend = () => {
  return (
    <Card id="skill-frontend" title="Frontend">
      <styled.div display="flex" gap={2} flexWrap="wrap">
        <LogoBadge>
          <styled.div display="flex" flexDir="column" alignItems="center" gap={2}>
            <SiReact size="3rem" color="#61DAFB" />
            React
          </styled.div>
        </LogoBadge>
        <LogoBadge>
          <styled.div display="flex" flexDir="column" alignItems="center" gap={2}>
            <SiNextdotjs size="3rem" />
            Next.js
          </styled.div>
        </LogoBadge>
        <LogoBadge>
          <styled.div display="flex" flexDir="column" alignItems="center" gap={2}>
            <SiRedux size="3rem" color="#764ABC" />
            Redux
          </styled.div>
        </LogoBadge>
        <LogoBadge>
          <styled.div display="flex" flexDir="column" alignItems="center" gap={2}>
            <SiTailwindcss size="3rem" color="#06B6D4" />
            Tailwind
          </styled.div>
        </LogoBadge>
      </styled.div>
    </Card>
  )
}

export default Frontend
