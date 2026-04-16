import { styled } from 'styled-system/jsx'
import { Steps } from '@ark-ui/react/steps'
import { timeline } from 'styled-system/recipes'
import { IoSparkles } from 'react-icons/io5'
import Badge from '../badge/Badge'

interface TimelineProps {
  items: {
    company: string
    title: string
    from: string
    to: string
    descriptions: string[]
  }[]
}

const Timeline = (props: TimelineProps) => {
  const { items } = props
  const styles = timeline()

  return (
    <Steps.Root orientation="vertical" className={styles.root}>
      <Steps.List className={styles.list}>
        {items.map((item, index) => (
          <Steps.Item key={item.title} index={index} className={styles.item}>
            <div className={styles.trigger}>
              <div className={styles.indicatorBox}>
                <Steps.Indicator className={styles.indicator} />
              </div>
              <styled.div w="full">
                <styled.div
                  display="flex"
                  justifyContent="space-between"
                  alignItems="center"
                  flexWrap={{ base: 'wrap', md: 'nowrap' }}
                >
                  <div className={styles.company}>{item.company}</div>
                  <styled.div flexShrink={0}>
                    <Badge colorPalette="blue" size="lg">
                      {item.from} - {item.to}
                    </Badge>
                  </styled.div>
                </styled.div>
                <styled.div className={styles.title} pb={4}>
                  {item.title}
                </styled.div>
                <styled.div display="flex" flexDir="column" gap={4}>
                  {item.descriptions.map((description, index) => (
                    <styled.div key={index} display="flex" gap={3} alignItems="center" className={styles.description}>
                      <styled.div w="1rem">
                        <IoSparkles size="1rem" />
                      </styled.div>
                      {description}
                    </styled.div>
                  ))}
                </styled.div>
              </styled.div>
            </div>
            <Steps.Separator className={styles.separator} />
          </Steps.Item>
        ))}
      </Steps.List>
    </Steps.Root>
  )
}

export default Timeline
