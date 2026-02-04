import { useTheme } from '../context/ThemeContext'

export default function Hero() {
  const { isDark, theme } = useTheme()

  return (
    <section 
      className="pt-12 md:pt-16 pb-12 md:pb-16 px-4 md:px-6 transition-colors duration-300"
      style={{ backgroundColor: theme.bg.primary }}
    >
      <div className="max-w-6xl mx-auto">
        <div className="space-y-6">
          <div>
            <h1 
              className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4 leading-tight"
              style={{ color: theme.text.primary }}
            >
              Blogorie
            </h1>
            <p 
              className="text-xl md:text-2xl max-w-2xl"
              style={{ color: theme.text.secondary }}
            >
              Stories, insights, and ideas from the world's brightest minds
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
