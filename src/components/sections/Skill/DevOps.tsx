import { styled } from 'styled-system/jsx'
import Badge from '@/components/ui/badge/Badge'
import Card from '@/components/ui/Card'

const DevOps = () => {
  return (
    <Card title="DevOps & Cloud">
      <styled.div display="flex" gap={2} flexWrap="wrap">
        <Badge colorPalette="slate" borderRadius="md" p={4} aspectRatio="1/1">
          <styled.div display="flex" flexDir="column" alignItems="center" gap={2}>
            <styled.i fontSize="5xl" className="devicon-docker-plain colored" />
            Docker
          </styled.div>
        </Badge>
        <Badge colorPalette="slate" borderRadius="md" p={4} aspectRatio="1/1">
          <styled.div display="flex" flexDir="column" alignItems="center" gap={2}>
            <styled.i fontSize="5xl" className="devicon-amazonwebservices-plain-wordmark colored" />
            AWS
          </styled.div>
        </Badge>
        <Badge colorPalette="slate" borderRadius="md" p={4} aspectRatio="1/1">
          <styled.div display="flex" flexDir="column" alignItems="center" gap={2}>
            <styled.i fontSize="5xl" className="devicon-azure-plain colored" />
            Azure
          </styled.div>
        </Badge>
      </styled.div>
    </Card>
  )
}

export default DevOps
