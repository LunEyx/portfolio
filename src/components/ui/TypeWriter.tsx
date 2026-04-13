import { useState, useEffect } from 'react'

interface TypeWriterProps {
  texts: string[]
}

const TypeWriter = (props: TypeWriterProps) => {
  const { texts } = props
  const [currentTextIdx, setCurrentTextIdx] = useState(0)
  const [displayText, setDisplayText] = useState('')

  useEffect(() => {
    // reset text
    setDisplayText('')

    let timer: NodeJS.Timeout

    const typeText = async (text: string) => {
      // Type the text
      for (const char of text) {
        setDisplayText((prev) => prev + char)
        await new Promise((resolve) => (timer = setTimeout(resolve, 100)))
      }

      await new Promise((resolve) => (timer = setTimeout(resolve, 500)))

      // Delete the text
      for (let i = 0; i < text.length; i++) {
        setDisplayText((prev) => prev.substring(0, prev.length - 1))
        await new Promise((resolve) => (timer = setTimeout(resolve, 40)))
      }

      await new Promise((resolve) => (timer = setTimeout(resolve, 150)))

      setCurrentTextIdx((prev) => (prev + 1) % texts.length)
    }

    typeText(texts[currentTextIdx])

    return () => clearTimeout(timer)
  }, [texts, currentTextIdx])

  return <>{displayText}</>
}

export default TypeWriter
