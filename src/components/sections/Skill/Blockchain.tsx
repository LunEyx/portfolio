import { styled } from 'styled-system/jsx'
import LogoBadge from '@/components/ui/badge/LogoBadge'
import Card from '@/components/ui/Card'
import { SiSolidity, SiEthereum, SiBnbchain } from 'react-icons/si'

const Blockchain = () => {
  return (
    <Card id="skill-blockchain" title="Blockchain">
      <styled.div display="flex" gap={2} flexWrap="wrap">
        <LogoBadge>
          <styled.div display="flex" flexDir="column" alignItems="center" gap={2}>
            <SiSolidity size="3rem" />
            Solidity
          </styled.div>
        </LogoBadge>
        <LogoBadge>
          <styled.div display="flex" flexDir="column" alignItems="center" gap={2}>
            <SiEthereum size="3rem" color="#627EEA" />
            Ethereum
          </styled.div>
        </LogoBadge>
        <LogoBadge>
          <styled.div display="flex" flexDir="column" alignItems="center" gap={2}>
            <SiBnbchain size="3rem" color="#F3BA2F" />
            BNB
          </styled.div>
        </LogoBadge>
      </styled.div>
    </Card>
  )
}

export default Blockchain
