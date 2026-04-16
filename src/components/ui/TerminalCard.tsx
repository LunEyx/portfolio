import { styled } from 'styled-system/jsx'

interface TerminalCardProps {
  title?: string
  children: React.ReactNode
}

const TerminalCard = (props: TerminalCardProps) => {
  const { title, children } = props
  return (
    <styled.div display="flex" flexDir="column" height="full">
      <styled.div
        display="flex"
        alignItems="center"
        position="relative"
        bgColor="#212121"
        border="1px solid #454545"
        boxShadow="0px 0px rgba(0, 0, 0, 0.7), 0 0 1px rgba(255, 255, 255, 0.1)"
        borderRadius="18px 18px 0 0"
        p={2}
        h="3rem"
      >
        <styled.div display="flex" gap={2} px={2}>
          <styled.div w="1rem" h="1rem" bgColor="#FF5F56" borderRadius="full" />
          <styled.div w="1rem" h="1rem" bgColor="#FFBD1E" borderRadius="full" />
          <styled.div w="1rem" h="1rem" bgColor="#27C93F" borderRadius="full" />
        </styled.div>
        <styled.div display="flex" justifyContent="center" w="full">
          <styled.div fontSize={{ base: 'xs', md: 'md' }}>{title}</styled.div>
        </styled.div>
      </styled.div>
      <styled.div border="1px solid #454545" borderRadius="0 0 18px 18px" p={8} flexGrow={1}>
        {children}
      </styled.div>
    </styled.div>
  )
}

export default TerminalCard
