import { styled } from 'styled-system/jsx'

interface HeadingProps {
  children: React.ReactNode
}

const Heading = (props: HeadingProps) => {
  return (
    <styled.h1 mt={24} mb={8}>
      {props.children}
    </styled.h1>
  )
}

export default Heading
