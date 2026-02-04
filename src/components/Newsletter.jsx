import { useState } from 'react'
import { useTheme } from '../context/ThemeContext'

export default function Newsletter() {
  const [email, setEmail] = useState('')
  const [subscribed, setSubscribed] = useState(false)
  const { isDark, theme } = useTheme()

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubscribed(true)
    setTimeout(() => setSubscribed(false), 3000)
    setEmail('')
  }

  return (
    <section 
      id="contact" 
      className="py-12 md:py-16 px-4 md:px-6 transition-colors duration-300"
      style={{ backgroundColor: theme.bg.primary }}
    >
      <div className="max-w-2xl mx-auto">
        <div 
          className="rounded-lg p-6 md:p-8 border transition-colors space-y-6"
          style={{
            backgroundColor: theme.bg.secondary,
            borderColor: theme.card.border,
          }}
        >
          <div className="space-y-2">
            <h2 className="text-2xl font-bold" style={{ color: theme.text.primary }}>Stay Updated</h2>
            <p className="transition-colors" style={{ color: theme.text.secondary }}>
              Get the latest stories delivered to your inbox.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-3">
            <div className="flex flex-col sm:flex-row gap-3">
              <input
                type="email"
                placeholder="your@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="flex-1 px-4 py-2 rounded border transition-colors"
                style={{
                  backgroundColor: theme.bg.primary,
                  borderColor: theme.card.border,
                  color: theme.text.primary,
                }}
              />
              <button 
                type="submit" 
                className="px-6 py-2 rounded font-semibold transition-all hover:opacity-80"
                style={{
                  backgroundColor: theme.text.primary,
                  color: theme.bg.primary,
                }}
              >
                {subscribed ? '✓ Done' : 'Subscribe'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  )
}
