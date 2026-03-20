import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'

export default function NotFoundPage() {
  return (
    <div className="min-h-screen pt-[72px] flex items-center justify-center px-4 bg-gray-50">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center max-w-md"
      >
        <p className="font-display text-8xl font-bold text-ocean-100 mb-4">404</p>
        <h1 className="section-heading mb-3">Page not found</h1>
        <p className="section-subheading mx-auto mb-8">
          Looks like this page got lost somewhere between Colombo and Kandy.
        </p>
        <Link to="/" className="btn-primary">
          Back to home
        </Link>
      </motion.div>
    </div>
  )
}
