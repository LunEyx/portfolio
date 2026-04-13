import { styled } from 'styled-system/jsx'

interface CardProps {
  icon?: string
  title: string
  children?: React.ReactNode | React.ReactNode[]
}

const Card = (props: CardProps) => {
  const { icon, title, children } = props

  return (
    <styled.div
      width="full"
      bg="rgb(17, 15, 20)"
      border="1px solid rgb(33, 32, 35)"
      borderRadius="xl"
      display="flex"
      flexDir="column"
      gap={4}
      p={4}
    >
      <styled.div display="flex" alignItems="center" gap="4">
        {icon && <img src={icon} alt="icon" />}
        <h3>{title}</h3>
      </styled.div>
      <styled.div display="flex" gap="4">
        {children}
      </styled.div>
    </styled.div>
  )
}

export default Card
