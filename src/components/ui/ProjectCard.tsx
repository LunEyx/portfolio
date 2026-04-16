import { styled } from 'styled-system/jsx'
import Badge from './badge/Badge'
interface ProjectCardProps {
  title: string
  description: string
  image: string
  tags: string[]
}

const ProjectCard = (props: ProjectCardProps) => {
  const { image, title, description, tags } = props

  return (
    <styled.div display="flex" flexDir="column" gap={4}>
      <styled.div w="full" h="200px">
        <styled.img src={image} alt={title} w="full" h="full" objectFit="cover" />
      </styled.div>
      <h3>{title}</h3>
      <styled.div color="fg.subtle">{description}</styled.div>
      <div>
        {tags.map((tag, index) => (
          <Badge key={index} colorPalette="blue">
            {tag}
          </Badge>
        ))}
      </div>
    </styled.div>
  )
}

export default ProjectCard
