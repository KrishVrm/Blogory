import { useTheme } from '../context/ThemeContext'
import Navbar from './Navbar'
import Hero from './Hero'
import LeftSidebar from './LeftSidebar'
import BlogSection from './BlogSection'
import Sidebar from './Sidebar'
import Newsletter from './Newsletter'
import Footer from './Footer'

export default function Homepage() {
  const { isDark, theme } = useTheme()

  return (
    <div style={{ backgroundColor: theme.bg.primary, color: theme.text.primary }} className="min-h-screen transition-colors duration-300">
      <Navbar />
      {/* <Hero /> */}
      <div className="flex flex-col lg:flex-row gap-6 md:gap-12 w-full py-10 px-0 md:px-5">
        <div className="hidden md:block md:w-40 lg:w-40 flex-shrink-0">
          <LeftSidebar />
        </div>
        <div className="flex-1 min-w-0">
          <BlogSection />
        </div>
        <div className="hidden lg:block lg:w-64 flex-shrink-0">
          <Sidebar />
        </div>
      </div>
      <Newsletter />
      <Footer />
    </div>
  )
}
