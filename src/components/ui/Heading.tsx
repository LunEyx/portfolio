import { styled } from 'styled-system/jsx'

interface HeadingProps {
  children: React.ReactNode
}

const Heading = (props: HeadingProps) => {
  return <styled.h2>{props.children}</styled.h2>
}

export default Heading
