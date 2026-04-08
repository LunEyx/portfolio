import { styled } from 'styled-system/jsx'
import Heading from '@/components/ui/Heading'
import Languages from './Languages'
import Database from './Database'
import ORM from './ORM'
import Frontend from './Frontend'
import Backend from './Backend'
import DevOps from './DevOps'
import Protocol from './Protocol'
import OS from './OS'
import AI from './AI'

const Skill = () => {
  return (
    <styled.div display="flex" flexDir="column" gap={4}>
      <Heading>Skill</Heading>
      <styled.div display="flex" gap={4}>
        <Languages />
        <DevOps />
      </styled.div>
      <styled.div display="flex" gap={4}>
        <Frontend />
        <Backend />
      </styled.div>
      <styled.div display="flex" gap={4}>
        <Database />
        <ORM />
        <Protocol />
      </styled.div>
      <styled.div display="flex" gap={4}>
        <OS />
        <AI />
      </styled.div>
    </styled.div>
  )
}

export default Skill
