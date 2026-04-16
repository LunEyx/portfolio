import { styled } from 'styled-system/jsx'
import Heading from '@/components/ui/Heading'
import ProjectCard from '../ui/ProjectCard'
import TetrisImg from '@/assets/projects/tetris.png'
import StickModelImg from '@/assets/projects/stick-model.png'
import WordahImg from '@/assets/projects/wordah.png'
import LuckyDrawImg from '@/assets/projects/lucky-draw.png'
import TerminalCard from '../ui/TerminalCard'

const Project = () => {
  const items = [
    {
      image: WordahImg,
      title: 'Wordah',
      description:
        'A vocabulary challenge that tasks players with listing every word they can recall to see how deep their linguistic knowledge goes.',
      tags: ['React.js', 'Typescript', 'AWS', 'Game'],
      link: 'http://wordah-web.s3-website-ap-southeast-2.amazonaws.com/',
    },
    {
      image: TetrisImg,
      title: 'Tetris Game with React',
      description:
        'A classic arcade implementation built to master state management and collision logic within the React lifecycle.',
      tags: ['React.js', 'JavaScript'],
      link: 'http://luneyx.github.io/tetris/',
    },
    {
      image: StickModelImg,
      title: 'Stick Model Drawing Tool',
      description: 'A specialized canvas utility built with Konva for manipulating and exporting skeletal 2D models.',
      tags: ['React.js', 'TypeScript', 'Konva', 'AWS', 'Game'],
      link: 'http://stick-model-web.s3-website-ap-southeast-2.amazonaws.com/',
    },
    {
      image: LuckyDrawImg,
      title: 'Lucky Draw System',
      description: 'A full-stack giveaway platform featuring a custom CMS for prize management and winner tracking.',
      tags: ['React.js', 'Next.js', 'Typescript', 'AWS', 'CMS'],
      link: 'https://lucky-draw-web-eosin.vercel.app/',
    },
  ]

  return (
    <styled.div>
      <span>
        <Heading>Project</Heading>
      </span>
      <styled.div display="flex" gap={4} flexWrap="wrap">
        {items.map((item, index) => (
          <styled.div key={index} w={{ base: '100%', sm: 'calc(50% - 1rem)' }}>
            <TerminalCard>
              <ProjectCard {...item} />
            </TerminalCard>
          </styled.div>
        ))}
      </styled.div>
    </styled.div>
  )
}

export default Project
