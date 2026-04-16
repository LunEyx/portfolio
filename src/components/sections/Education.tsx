import { styled } from 'styled-system/jsx'
import Heading from '@/components/ui/Heading'
import Badge from '../ui/badge/Badge'

const Education = () => {
  return (
    <styled.div display="flex" flexDir="column" alignItems="flex-start" gap={2}>
      <span>
        <Heading>Education</Heading>
      </span>
      <h2>The University of Science and Technology</h2>
      <h3>Bachelor Of Computer Science</h3>
      <Badge colorPalette="blue" size="lg">
        2017 - 2020
      </Badge>
    </styled.div>
  )
}

export default Education
