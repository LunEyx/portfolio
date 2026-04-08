import { styled } from 'styled-system/jsx'
import Badge from '@/components/ui/badge/Badge'
import Card from '@/components/ui/Card'

const Backend = () => {
  return (
    <Card title="Backend">
      <styled.div display="flex" gap={2} flexWrap="wrap">
        <Badge colorPalette="slate" borderRadius="md" p={4} aspectRatio="1/1">
          <styled.div display="flex" flexDir="column" alignItems="center" gap={2}>
            <styled.i fontSize="5xl" className="devicon-nodejs-plain colored" />
            Node.js
          </styled.div>
        </Badge>
        <Badge colorPalette="slate" borderRadius="md" p={4} aspectRatio="1/1">
          <styled.div display="flex" flexDir="column" alignItems="center" gap={2}>
            <styled.i fontSize="5xl" className="devicon-express-original" />
            Express
          </styled.div>
        </Badge>
        <Badge colorPalette="slate" borderRadius="md" p={4} aspectRatio="1/1">
          <styled.div display="flex" flexDir="column" alignItems="center" gap={2}>
            <styled.i fontSize="5xl" className="devicon-nestjs-plain colored" />
            Nest.js
          </styled.div>
        </Badge>
      </styled.div>
    </Card>
  )
}

export default Backend
