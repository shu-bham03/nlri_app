export const theme = {
  colors: {
    primary: {
      DEFAULT: 'hsl(221.2, 83.2%, 53.3%)',
      foreground: 'hsl(210, 40%, 98%)',
    },
    secondary: {
      DEFAULT: 'hsl(210, 40%, 96.1%)',
      foreground: 'hsl(222.2, 47.4%, 11.2%)',
    },
    accent: {
      DEFAULT: 'hsl(210, 40%, 96.1%)',
      foreground: 'hsl(222.2, 47.4%, 11.2%)',
    },
  },
  spacing: {
    containerPadding: '2rem',
    sectionSpacing: '5rem',
  },
  radius: {
    DEFAULT: '0.5rem',
    lg: '0.5rem',
    md: 'calc(0.5rem - 2px)',
    sm: 'calc(0.5rem - 4px)',
  },
} as const

export type Theme = typeof theme
