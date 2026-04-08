import { styled } from 'styled-system/jsx'
import Badge from '@/components/ui/badge/Badge'
import Card from '@/components/ui/Card'

const AI = () => {
  return (
    <Card title="AI">
      <styled.div display="flex" gap={2} flexWrap="wrap">
        <Badge colorPalette="slate" borderRadius="md" p={4} aspectRatio="1/1">
          <styled.div display="flex" flexDir="column" alignItems="center" gap={2}>
            <styled.i fontSize="5xl" className="devicon-github-original colored" />
            GitHub Copilot
          </styled.div>
        </Badge>
        <Badge colorPalette="slate" borderRadius="md" p={4} aspectRatio="1/1">
          <styled.div display="flex" flexDir="column" alignItems="center" gap={2}>
            <styled.i fontSize="5xl" className="devicon-google-plain colored" />
            Gemini CLI
          </styled.div>
        </Badge>
      </styled.div>
    </Card>
  )
}

export default AI
