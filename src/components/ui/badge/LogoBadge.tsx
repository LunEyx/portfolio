import Badge from './Badge'

interface LogoBadgeProps {
  children: React.ReactNode
}

const LogoBadge = (props: LogoBadgeProps) => {
  const { children } = props
  return (
    <Badge
      colorPalette="slate"
      borderRadius="md"
      p={4}
      aspectRatio="1/1"
      w="6.5rem"
      display="flex"
      justifyContent="center"
      alignItems="center"
      textAlign="center"
    >
      {children}
    </Badge>
  )
}

export default LogoBadge
