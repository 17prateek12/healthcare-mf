import { useEffect, useState } from 'react'

type Props = {
    text: string
    className?: string
    speed?: number
}

export default function TypingText({
    text,
    className = '',
    speed = 30
}: Props) {
    const [displayed, setDisplayed] = useState('')

    useEffect(() => {
        let index = 0
        setDisplayed('')

        const interval = setInterval(() => {
            index++
            setDisplayed(text.slice(0, index))

            if (index >= text.length) clearInterval(interval)
        }, speed)

        return () => clearInterval(interval)
    }, [text, speed])

    return <span className={className}>{displayed}</span>
}