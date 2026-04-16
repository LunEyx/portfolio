import { styled } from 'styled-system/jsx'
import LogoBadge from '@/components/ui/badge/LogoBadge'
import Card from '@/components/ui/Card'
import { SiNodedotjs, SiExpress, SiNestjs } from 'react-icons/si'

const Backend = () => {
  return (
    <Card id="skill-backend" title="Backend">
      <styled.div display="flex" gap={2} flexWrap="wrap">
        <LogoBadge>
          <styled.div display="flex" flexDir="column" alignItems="center" gap={2}>
            <SiNodedotjs size="3rem" color="#339933" />
            Node.js
          </styled.div>
        </LogoBadge>
        <LogoBadge>
          <styled.div display="flex" flexDir="column" alignItems="center" gap={2}>
            <SiExpress size="3rem" />
            Express
          </styled.div>
        </LogoBadge>
        <LogoBadge>
          <styled.div display="flex" flexDir="column" alignItems="center" gap={2}>
            <SiNestjs size="3rem" color="#E0234E" />
            Nest.js
          </styled.div>
        </LogoBadge>
      </styled.div>
    </Card>
  )
}

export default Backend
