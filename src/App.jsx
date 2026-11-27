



import { Routes, Route, Link } from 'react-router-dom'

import StudentLogin from './pages/studentlogin'
import StaffLogin from './pages/stafflogin'
import AdminLogin from './pages/adminlogin'

function Home() {
  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center justify-center p-6">

      <h1 className="text-4xl font-bold text-orange-500 mb-3">
        CanteenIQ
      </h1>

      <p className="text-gray-600 mb-8">
        AI-Powered Smart Campus Canteen
      </p>

      <div className="grid gap-5 md:grid-cols-3 w-full max-w-4xl">

        <LoginCard
          title="Student Login"
          link="/login/student"
        />

        <LoginCard
          title="Staff Login"
          link="/login/staff"
        />

        <LoginCard
          title="Admin Login"
          link="/login/admin"
        />

      </div>
    </div>
  )
}

function LoginCard({ title, link }) {
  return (
    <Link
      to={link}
      className="bg-white p-8 rounded-xl shadow text-center hover:shadow-lg transition"
    >
      <h2 className="text-xl font-bold text-gray-800">
        {title}
      </h2>

      <p className="text-orange-500 mt-4 font-semibold">
        Login →
      </p>
    </Link>
  )
}

function Dashboard({ role }) {
  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center justify-center p-6">

      <h1 className="text-4xl font-bold text-orange-500 mb-10">
        CanteenIQ
      </h1>

      <div className="bg-white rounded-2xl shadow-xl p-12 text-center w-full max-w-2xl">

        <h2 className="text-3xl font-bold text-gray-800">
          Welcome to {role} Dashboard
        </h2>

        <p className="text-gray-500 mt-4 text-lg">
          Your {role.toLowerCase()} dashboard is working!
        </p>

        <Link
          to="/"
          className="inline-block mt-8 bg-orange-500 text-white px-8 py-3 rounded-lg hover:bg-orange-600 transition"
        >
          Back to Home
        </Link>

      </div>
    </div>
  )
}

function App() {
  return (
    <Routes>

      {/* Home Page */}
      <Route path="/" element={<Home />} />

      {/* Login Pages */}
      <Route
        path="/login/student"
        element={<StudentLogin />}
      />

      <Route
        path="/login/staff"
        element={<StaffLogin />}
      />

      <Route
        path="/login/admin"
        element={<AdminLogin />}
      />

      {/* Dashboard Pages */}
      <Route
        path="/student/dashboard"
        element={<Dashboard role="Student" />}
      />

      <Route
        path="/staff/dashboard"
        element={<Dashboard role="Staff" />}
      />

      <Route
        path="/admin/dashboard"
        element={<Dashboard role="Admin" />}
      />

    </Routes>
  )
}

export default App
