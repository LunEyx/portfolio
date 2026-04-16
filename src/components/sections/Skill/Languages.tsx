import { styled } from 'styled-system/jsx'
import LogoBadge from '@/components/ui/badge/LogoBadge'
import Card from '@/components/ui/Card'
import { SiJavascript, SiTypescript, SiPython, SiGnubash } from 'react-icons/si'

const Languages = () => {
  return (
    <Card id="skill-languages" title="Languages">
      <styled.div display="flex" gap={2} flexWrap="wrap">
        <LogoBadge>
          <styled.div display="flex" flexDir="column" alignItems="center" justifyContent="center" gap={2}>
            <SiJavascript size="3rem" color="#F7DF1E" />
            JavaScript
          </styled.div>
        </LogoBadge>
        <LogoBadge>
          <styled.div display="flex" flexDir="column" alignItems="center" gap={2}>
            <SiTypescript size="3rem" color="#3178C6" />
            TypeScript
          </styled.div>
        </LogoBadge>
        <LogoBadge>
          <styled.div display="flex" flexDir="column" alignItems="center" gap={2}>
            <SiPython size="3rem" color="#3776AB" />
            Python
          </styled.div>
        </LogoBadge>
        <LogoBadge>
          <styled.div display="flex" flexDir="column" alignItems="center" gap={2}>
            <SiGnubash size="3rem" color="#4EAA25" />
            Bash
          </styled.div>
        </LogoBadge>
      </styled.div>
    </Card>
  )
}

export default Languages
