import { styled } from 'styled-system/jsx'
import Badge from '@/components/ui/badge/Badge'
import Card from '@/components/ui/Card'

const OS = () => {
  return (
    <Card title="OS">
      <styled.div display="flex" gap={2} flexWrap="wrap">
        <Badge colorPalette="slate" borderRadius="md" p={4} aspectRatio="1/1">
          <styled.div display="flex" flexDir="column" alignItems="center" gap={2}>
            <styled.i fontSize="5xl" className="devicon-windows8-original colored" />
            Windows
          </styled.div>
        </Badge>
        <Badge colorPalette="slate" borderRadius="md" p={4} aspectRatio="1/1">
          <styled.div display="flex" flexDir="column" alignItems="center" gap={2}>
            <styled.i fontSize="5xl" className="devicon-apple-original colored" />
            Mac
          </styled.div>
        </Badge>
        <Badge colorPalette="slate" borderRadius="md" p={4} aspectRatio="1/1">
          <styled.div display="flex" flexDir="column" alignItems="center" gap={2}>
            <styled.i fontSize="5xl" className="devicon-linux-plain colored" />
            Linux
          </styled.div>
        </Badge>
        <Badge colorPalette="slate" borderRadius="md" p={4} aspectRatio="1/1">
          <styled.div display="flex" flexDir="column" alignItems="center" gap={2}>
            <styled.i fontSize="5xl" className="devicon-ubuntu-plain colored" />
            WSL2
          </styled.div>
        </Badge>
      </styled.div>
    </Card>
  )
}

export default OS
