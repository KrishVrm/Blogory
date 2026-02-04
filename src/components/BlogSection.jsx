import { useState, useEffect } from 'react'
import { useTheme } from '../context/ThemeContext'
import BlogCard from './BlogCard'

export default function BlogSection() {
  const [blogs, setBlogs] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const { isDark, theme } = useTheme()

  useEffect(() => {
    const fetchNews = async () => {
      try {
        setLoading(true)
        const apiKey = import.meta.env.VITE_NEWS_API_KEY
        
        if (!apiKey) {
          setError('API key not configured. Add VITE_NEWS_API_KEY to your .env file')
          setLoading(false)
          return
        }

        const response = await fetch(
          `https://newsapi.org/v2/top-headlines?country=us&apiKey=${apiKey}`
        )
        
        if (!response.ok) {
          throw new Error('Failed to fetch news')
        }

        const data = await response.json()
        
        if (data.articles) {
          const formattedBlogs = data.articles.map((article, index) => ({
            title: article.title,
            description: article.description || article.content?.slice(0, 150) || 'No description available',
            tags: article.source?.name ? [article.source.name] : ['News'],
            date: new Date(article.publishedAt).toLocaleDateString('en-US', { 
              year: 'numeric', 
              month: 'short', 
              day: 'numeric' 
            }),
            readTime: Math.ceil((article.content?.length || 0) / 200) || 5,
            featured: index === 0,
            image: article.urlToImage,
            url: article.url,
          }))
          
          setBlogs(formattedBlogs)
          setError(null)
        }
      } catch (err) {
        setError(err.message || 'Failed to fetch news articles')
        console.error('Error fetching news:', err)
      } finally {
        setLoading(false)
      }
    }

    fetchNews()
  }, [])

  return (
    <section 
      id="blog" 
      className="transition-colors duration-300"
      style={{ backgroundColor: theme.bg.primary }}
    >
      <div className="space-y-8 md:space-y-12 md:space-y-16 px-10">
        
        {/* Loading State */}
        {loading && (
          <div className="text-center py-12">
            <div className="inline-block">
              <div className="animate-spin rounded-full h-12 w-12 border-2" style={{ borderColor: theme.text.tertiary, borderTopColor: theme.text.primary }}></div>
            </div>
            <p className="mt-4 transition-colors" style={{ color: theme.text.secondary }}>Loading articles...</p>
          </div>
        )}

        {/* Error State */}
        {error && (
          <div 
            className="rounded-lg p-6 border"
            style={{ 
              borderColor: theme.text.tertiary,
              backgroundColor: theme.bg.secondary
            }}
          >
            <p className="font-semibold" style={{ color: theme.text.primary }}>⚠️ {error}</p>
            <p className="text-sm mt-2 transition-colors" style={{ color: theme.text.secondary }}>
              To use the NewsAPI, get a free API key from <a href="https://newsapi.org" target="_blank" rel="noopener noreferrer" className="underline">newsapi.org</a> and add it to your <code>.env</code> file as <code>VITE_NEWS_API_KEY</code>
            </p>
          </div>
        )}

        {/* Featured Article - Large Grid Item */}
        {!loading && !error && blogs.length > 0 && (
          <>
            <div>
              <BlogCard {...blogs[0]} featured={true} />
            </div>

            {/* Grid of Articles - 3 column layout */}
            {blogs.length > 1 && (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-fr">
                {blogs.slice(1, 7).map((blog, i) => (
                  <BlogCard key={i} {...blog} featured={false} />
                ))}
              </div>
            )}

            {/* Additional Articles - 4 column layout if available */}
            {blogs.length > 7 && (
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {blogs.slice(7, 11).map((blog, i) => (
                  <BlogCard key={i} {...blog} featured={false} />
                ))}
              </div>
            )}
          </>
        )}
      </div>
    </section>
  )
}
