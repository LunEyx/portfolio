import { styled } from 'styled-system/jsx'
import LogoBadge from '@/components/ui/badge/LogoBadge'
import Card from '@/components/ui/Card'
import { SiGithubcopilot, SiGooglegemini } from 'react-icons/si'

const AI = () => {
  return (
    <Card id="skill-ai" title="AI">
      <styled.div display="flex" gap={2} flexWrap="wrap">
        <LogoBadge>
          <styled.div display="flex" flexDir="column" alignItems="center" gap={2}>
            <SiGithubcopilot size="3rem" color="#6E40C9" />
            GitHub Copilot
          </styled.div>
        </LogoBadge>
        <LogoBadge>
          <styled.div display="flex" flexDir="column" alignItems="center" gap={2}>
            <SiGooglegemini size="3rem" color="#8E75C2" />
            Gemini CLI
          </styled.div>
        </LogoBadge>
      </styled.div>
    </Card>
  )
}

export default AI
