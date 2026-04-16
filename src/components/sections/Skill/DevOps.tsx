import { styled } from 'styled-system/jsx'
import LogoBadge from '@/components/ui/badge/LogoBadge'
import Card from '@/components/ui/Card'
import { FaAws } from 'react-icons/fa'
import { SiDocker } from 'react-icons/si'
import { VscAzure } from 'react-icons/vsc'

const DevOps = () => {
  return (
    <Card id="skill-devops" title="DevOps & Cloud">
      <styled.div display="flex" gap={2} flexWrap="wrap">
        <LogoBadge>
          <styled.div display="flex" flexDir="column" alignItems="center" gap={2}>
            <SiDocker size="3rem" color="#2496ED" />
            Docker
          </styled.div>
        </LogoBadge>
        <LogoBadge>
          <styled.div display="flex" flexDir="column" alignItems="center" gap={2}>
            <FaAws size="3rem" color="#FF9900" />
            AWS
          </styled.div>
        </LogoBadge>
        <LogoBadge>
          <styled.div display="flex" flexDir="column" alignItems="center" gap={2}>
            <VscAzure size="3rem" color="#0078D4" />
            Azure
          </styled.div>
        </LogoBadge>
      </styled.div>
    </Card>
  )
}

export default DevOps
