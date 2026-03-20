import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useAuth } from '../context/AuthContext'
import { INTEREST_TAGS } from '../utils/helpers'

export default function RegisterPage() {
  const { register } = useAuth()
  const navigate     = useNavigate()

  const [form, setForm]       = useState({ name: '', email: '', password: '' })
  const [interests, setInterests] = useState([])
  const [error, setError]     = useState('')
  const [loading, setLoading] = useState(false)

  const handleChange = e =>
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }))

  const toggleInterest = tag =>
    setInterests(prev =>
      prev.includes(tag) ? prev.filter(t => t !== tag) : [...prev, tag]
    )

  const handleSubmit = async e => {
    e.preventDefault()
    if (form.password.length < 8) {
      setError('Password must be at least 8 characters.')
      return
    }
    setError('')
    setLoading(true)
    try {
      await register(form.name, form.email, form.password)
      navigate('/dashboard')
    } catch (err) {
      setError(err.response?.data?.message || 'Something went wrong. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen pt-[72px] flex items-center justify-center px-4 bg-gray-50 py-12">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md"
      >
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-8">

          <div className="text-center mb-8">
            <div className="w-12 h-12 rounded-full bg-ocean-600 flex items-center justify-center mx-auto mb-4">
              <span className="text-white font-display font-bold">CJ</span>
            </div>
            <h1 className="font-display text-2xl font-bold text-gray-900 mb-1">
              Start your journey
            </h1>
            <p className="text-sm text-gray-500">
              Create a free account to save trips and get AI recommendations
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {error && (
              <div className="bg-red-50 border border-red-200 text-red-700 text-sm px-4 py-3 rounded-xl">
                {error}
              </div>
            )}

            <div>
              <label className="text-sm font-medium text-gray-700 block mb-1">Full name</label>
              <input
                name="name" type="text" required autoComplete="name"
                value={form.name} onChange={handleChange}
                placeholder="Alex Johnson"
                className="input-field"
              />
            </div>

            <div>
              <label className="text-sm font-medium text-gray-700 block mb-1">Email address</label>
              <input
                name="email" type="email" required autoComplete="email"
                value={form.email} onChange={handleChange}
                placeholder="you@example.com"
                className="input-field"
              />
            </div>

            <div>
              <label className="text-sm font-medium text-gray-700 block mb-1">Password</label>
              <input
                name="password" type="password" required autoComplete="new-password"
                value={form.password} onChange={handleChange}
                placeholder="At least 8 characters"
                className="input-field"
              />
            </div>

            {/* Travel interests */}
            <div>
              <label className="text-sm font-medium text-gray-700 block mb-2">
                Travel interests <span className="text-gray-400 font-normal">(optional)</span>
              </label>
              <div className="flex flex-wrap gap-2">
                {INTEREST_TAGS.map(tag => (
                  <button
                    key={tag}
                    type="button"
                    onClick={() => toggleInterest(tag)}
                    className={`text-xs px-3 py-1.5 rounded-full border transition-all ${
                      interests.includes(tag)
                        ? 'bg-ocean-600 text-white border-ocean-600'
                        : 'border-gray-200 text-gray-600 hover:border-ocean-300'
                    }`}
                  >
                    {tag}
                  </button>
                ))}
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="btn-primary w-full justify-center py-3 mt-2"
            >
              {loading ? (
                <>
                  <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z"/>
                  </svg>
                  Creating account…
                </>
              ) : 'Create free account'}
            </button>

            <p className="text-xs text-gray-400 text-center">
              By signing up you agree to our{' '}
              <Link to="/terms" className="underline hover:text-gray-600">Terms</Link>
              {' '}and{' '}
              <Link to="/privacy" className="underline hover:text-gray-600">Privacy Policy</Link>.
            </p>
          </form>

          <p className="text-center text-sm text-gray-500 mt-6">
            Already have an account?{' '}
            <Link to="/login" className="text-ocean-600 font-medium hover:underline">
              Sign in
            </Link>
          </p>
        </div>
      </motion.div>
    </div>
  )
}
