import { styled } from 'styled-system/jsx'
import Heading from '@/components/ui/Heading'
import Languages from './Languages'
import Database from './Database'
import ORM from './ORM'
import Frontend from './Frontend'
import Backend from './Backend'
import DevOps from './DevOps'
import Blockchain from './Blockchain'
import OS from './OS'
import AI from './AI'
import SideNavigator from '@/components/ui/sideNavigator/SideNavigator'

const Skill = () => {
  const items = [
    { title: 'Languages', id: 'skill-languages' },
    { title: 'DevOps', id: 'skill-devops' },
    { title: 'Frontend', id: 'skill-frontend' },
    { title: 'Backend', id: 'skill-backend' },
    { title: 'Database', id: 'skill-database' },
    { title: 'ORM', id: 'skill-orm' },
    { title: 'Blockchain', id: 'skill-blockchain' },
    { title: 'OS', id: 'skill-os' },
    { title: 'AI', id: 'skill-ai' },
  ]

  return (
    <styled.div id="skill" display="flex" flexDir="column" gap={4}>
      <span>
        <Heading>Skill</Heading>
      </span>
      <styled.div display="flex" justifyContent="space-between">
        <styled.div>
          <Languages />
          <DevOps />
          <Frontend />
          <Backend />
          <Database />
          <ORM />
          <Blockchain />
          <OS />
          <AI />
        </styled.div>
        <styled.div
          display={{ base: 'none', md: 'flex' }}
          flexDir="column"
          gap={2}
          fontWeight="medium"
          color="fg.subtle"
        >
          <styled.div position="sticky" top="5rem">
            <SideNavigator items={items} />
          </styled.div>
        </styled.div>
      </styled.div>
    </styled.div>
  )
}

export default Skill
