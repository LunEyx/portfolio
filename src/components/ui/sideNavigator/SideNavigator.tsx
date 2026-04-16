import { useState, useEffect } from 'react'
import { Steps } from '@ark-ui/react/steps'
import { sideNavigator } from 'styled-system/recipes'

interface SideNavigatorProps {
  items: {
    title: string
    id: string // The ID of the target section to track
  }[]
}

const SideNavigator = (props: SideNavigatorProps) => {
  const { items } = props
  const [activeStep, setActiveStep] = useState(0)
  const styles = sideNavigator()

  useEffect(() => {
    const observers = new Map<string, IntersectionObserverEntry>()

    const handleIntersect = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        observers.set(entry.target.id, entry)
      })

      // Find the first visible element that is closest to the top of the viewport
      const visibleEntries = Array.from(observers.values()).filter((entry) => entry.isIntersecting)

      if (visibleEntries.length > 0) {
        // Sort by distance from top and pick the best one
        const bestEntry = visibleEntries.reduce((prev, curr) => {
          return curr.boundingClientRect.top < prev.boundingClientRect.top ? curr : prev
        })

        const index = items.findIndex((item) => item.id === bestEntry.target.id)
        if (index !== -1) {
          setActiveStep(index)
        }
      }
    }

    const observer = new IntersectionObserver(handleIntersect, {
      // Trigger when section crosses the 25% line of the viewport
      rootMargin: '-30% 0px -74% 0px',
      threshold: 0,
    })

    items.forEach((item) => {
      const el = document.getElementById(item.id)
      if (el) observer.observe(el)
    })

    return () => observer.disconnect()
  }, [items])

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id)
    if (element) {
      const viewportOffset = window.innerHeight * 0.25
      const elementTop = element.getBoundingClientRect().top + window.pageYOffset

      window.scrollTo({
        top: elementTop - viewportOffset,
        behavior: 'smooth',
      })
    }
  }

  return (
    <Steps.Root orientation="vertical" className={styles.root} step={activeStep}>
      <Steps.List className={styles.list}>
        {items.map((item, index) => (
          <Steps.Item key={item.title} index={index} className={styles.item}>
            <Steps.Trigger className={styles.trigger} onClick={() => scrollToSection(item.id)}>
              <div className={styles.indicatorBox}>
                <Steps.Indicator className={styles.indicator} />
              </div>
              <span className={styles.title}>{item.title}</span>
            </Steps.Trigger>
            <Steps.Separator className={styles.separator} />
          </Steps.Item>
        ))}
      </Steps.List>
    </Steps.Root>
  )
}

export default SideNavigator
