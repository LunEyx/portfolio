import { styled } from 'styled-system/jsx'
import type { HTMLStyledProps } from 'styled-system/types'

interface CardProps extends HTMLStyledProps<'div'> {
  icon?: string
  title: string
  children?: React.ReactNode
}

const Card = (props: CardProps) => {
  const { icon, title, children, ...otherProps } = props

  return (
    <styled.div width="full" display="flex" flexDir="column" gap={4} p={4} {...otherProps}>
      <styled.div display="flex" alignItems="center" gap="4">
        {icon && <img src={icon} alt="icon" />}
        <h2>{title}</h2>
      </styled.div>
      <styled.div display="flex" gap="4" flexWrap="wrap">
        {children}
      </styled.div>
    </styled.div>
  )
}

export default Card
