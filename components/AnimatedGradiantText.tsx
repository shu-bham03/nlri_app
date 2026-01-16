'use client'
import React, { useState, useEffect, useMemo } from 'react'

// --- Types ---
interface AnimatedGradientTextProps {
  children: string // The text to animate
  speed?: number // Delay between characters in ms (default: 80)
  loop?: boolean // Should it restart automatically? (default: true)
  pauseDuration?: number // Pause before loop in ms (default: 1500)
  className?: string // External wrapper class
  gradient?: string // CSS gradient string (default: Purple/Pink)
  fontSize?: string // Font size (default: '2.5rem')
}

// --- Component ---
const AnimatedGradientText: React.FC<AnimatedGradientTextProps> = ({
  children,
  speed = 80,
  loop = true,
  pauseDuration = 1500,
  className = '',
  gradient = 'linear-gradient(135deg, #6366f1 0%, #a855f7 50%, #ec4899 100%)',
  fontSize = '2.5rem',
}) => {
  const [loopKey, setLoopKey] = useState(0) // Used to force re-renders for looping

  // 1. Inject CSS styles only once on mount
  useEffect(() => {
    const styleId = 'animated-gradient-text-styles'
    if (!document.getElementById(styleId)) {
      const style = document.createElement('style')
      style.id = styleId
      style.innerHTML = `
        .ag-char-wrapper {
          display: flex;
          flex-wrap: wrap;
          justify-content: center;
          line-height: 1.4;
        }
        .ag-char {
          display: inline-block;
          background-size: 200% auto;
          background-clip: text;
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          animation: ag-pop-up 0.6s cubic-bezier(0.34, 1.56, 0.64, 1) forwards;
          opacity: 0;
          white-space: pre; /* Preserves spaces exactly */
        }
        .ag-char.space {
          width: 0.3em; /* specific width for spaces */
        }
        @keyframes ag-pop-up {
          0% {
            opacity: 0;
            transform: translateY(30px) scale(0.5);
            filter: blur(10px);
          }
          70% {
            transform: translateY(-5px) scale(1.1);
          }
          100% {
            opacity: 1;
            transform: translateY(0) scale(1);
            filter: blur(0);
          }
        }
      `
      document.head.appendChild(style)
    }
  }, [])

  // 2. Handle Looping Logic
  useEffect(() => {
    if (!loop) return

    const textLength = children.length
    // Total time = (chars * speed) + (animation duration buffer) + pause
    const totalDuration = textLength * speed + 600 + pauseDuration

    const timer = setTimeout(() => {
      setLoopKey((prev) => prev + 1)
    }, totalDuration)

    return () => clearTimeout(timer)
  }, [children, speed, loop, pauseDuration, loopKey])

  // 3. Render Characters
  // We wrap this in useMemo so we don't recalculate on every render unless text/speed changes
  const characters = useMemo(() => {
    return children.split('').map((char, index) => {
      const isSpace = char === ' '

      return (
        <span
          key={`${loopKey}-${index}`} // key changes on loop to restart animation
          className={`ag-char ${isSpace ? 'space' : ''}`}
          style={{
            backgroundImage: gradient,
            animationDelay: `${index * speed}ms`,
          }}
        >
          {isSpace ? '\u00A0' : char} {/* \u00A0 ensures space takes up width */}
        </span>
      )
    })
  }, [children, loopKey, speed, gradient])

  return (
    <div className={`ag-char-wrapper ${className}`} style={{ fontSize }}>
      {characters}
    </div>
  )
}

export default AnimatedGradientText
