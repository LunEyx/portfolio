import { styled } from 'styled-system/jsx'
import Heading from '@/components/ui/Heading'

const Education = () => {
  return (
    <styled.div display="flex" flexDir="column">
      <Heading>Education</Heading>
      <styled.h3>The University of Science and Technology</styled.h3>
      <div>Bachelor Of Computer Science</div>
      <div>2017 - 2020</div>
    </styled.div>
  )
}

export default Education
