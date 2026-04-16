import { styled } from 'styled-system/jsx'
import LogoBadge from '@/components/ui/badge/LogoBadge'
import Card from '@/components/ui/Card'
import { FaWindows, FaApple, FaLinux } from 'react-icons/fa'

const OS = () => {
  return (
    <Card id="skill-os" title="OS">
      <styled.div display="flex" gap={2} flexWrap="wrap">
        <LogoBadge>
          <styled.div display="flex" flexDir="column" alignItems="center" gap={2}>
            <FaWindows size="3rem" color="#0078D6" />
            Windows
          </styled.div>
        </LogoBadge>
        <LogoBadge>
          <styled.div display="flex" flexDir="column" alignItems="center" gap={2}>
            <FaApple size="3rem" />
            Mac
          </styled.div>
        </LogoBadge>
        <LogoBadge>
          <styled.div display="flex" flexDir="column" alignItems="center" gap={2}>
            <FaLinux size="3rem" />
            Linux
          </styled.div>
        </LogoBadge>
      </styled.div>
    </Card>
  )
}

export default OS
