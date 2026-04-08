import { styled } from 'styled-system/jsx'
import Badge from '@/components/ui/badge/Badge'
import Card from '@/components/ui/Card'

const ORM = () => {
  return (
    <Card title="ORM">
      <styled.div display="flex" gap={2} flexWrap="wrap">
        <Badge colorPalette="slate" borderRadius="md" p={4} aspectRatio="1/1">
          <styled.div display="flex" flexDir="column" alignItems="center" gap={2}>
            <styled.i fontSize="5xl" className="devicon-prisma-original colored" />
            Prisma
          </styled.div>
        </Badge>
        <Badge colorPalette="slate" borderRadius="md" p={4} aspectRatio="1/1">
          <styled.div display="flex" flexDir="column" alignItems="center" gap={2}>
            <styled.i fontSize="5xl" className="devicon-graphql-plain colored" />
            GraphQL
          </styled.div>
        </Badge>
      </styled.div>
    </Card>
  )
}

export default ORM
