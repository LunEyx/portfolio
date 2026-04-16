import { styled } from 'styled-system/jsx'
import LogoBadge from '@/components/ui/badge/LogoBadge'
import Card from '@/components/ui/Card'
import { SiPrisma, SiGraphql } from 'react-icons/si'

const ORM = () => {
  return (
    <Card id="skill-orm" title="ORM">
      <styled.div display="flex" gap={2} flexWrap="wrap">
        <LogoBadge>
          <styled.div display="flex" flexDir="column" alignItems="center" gap={2}>
            <SiPrisma size="3rem" />
            Prisma
          </styled.div>
        </LogoBadge>
        <LogoBadge>
          <styled.div display="flex" flexDir="column" alignItems="center" gap={2}>
            <SiGraphql size="3rem" color="#E10098" />
            GraphQL
          </styled.div>
        </LogoBadge>
      </styled.div>
    </Card>
  )
}

export default ORM
