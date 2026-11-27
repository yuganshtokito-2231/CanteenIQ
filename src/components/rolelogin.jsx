


import { useNavigate } from 'react-router-dom'

function RoleLogin({ role, description, color }) {
  const navigate = useNavigate()

  const handleLogin = (e) => {
    e.preventDefault()

    if (role === 'Student') {
      navigate('/student/dashboard')
    } else if (role === 'Staff') {
      navigate('/staff/dashboard')
    } else if (role === 'Admin') {
      navigate('/admin/dashboard')
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4">
      <div className="bg-white p-8 rounded-2xl shadow-lg w-full max-w-md">
        <h1 className="text-3xl font-bold text-center mb-2">
          CanteenIQ
        </h1>

        <h2 className="text-2xl font-semibold text-center mb-2" style={{ color }}>
          {role} Login
        </h2>

        <p className="text-gray-500 text-center mb-6">
          {description}
        </p>

        <form onSubmit={handleLogin} className="space-y-4">
          <input
            type="email"
            placeholder="Enter Email"
            required
            className="w-full border p-3 rounded-lg"
          />

          <input
            type="password"
            placeholder="Enter Password"
            required
            className="w-full border p-3 rounded-lg"
          />

          <button
            type="submit"
            className="w-full bg-orange-500 text-white p-3 rounded-lg font-semibold hover:bg-orange-600"
          >
            Login as {role}
          </button>
        </form>
      </div>
    </div>
  )
}

export default RoleLogin
