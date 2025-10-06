import React, { useEffect, useState } from 'react'
import { Routes, Route } from 'react-router-dom'
import NavBar from './components/NavBar'
import Dashboard from './pages/Dashboard'
import EmployeeForm from './pages/EmployeeForm'

export default function App() {
  const [employees, setEmployees] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    async function fetchUsers() {
      setLoading(true)
      try {
        const res = await fetch('https://jsonplaceholder.typicode.com/users')
        if (!res.ok) throw new Error('Network response was not ok')
        const data = await res.json()
        const mapped = data.map(u => ({ id: u.id, name: u.name, email: u.email }))
        setEmployees(mapped)
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }
    fetchUsers()
  }, [])

  const addEmployee = (employee) => {
    const maxId = employees.length ? Math.max(...employees.map(e => e.id)) : 0
    const newEmp = { id: maxId + 1, ...employee }
    setEmployees(prev => [newEmp, ...prev])
  }

  return (
    <>
      <NavBar />
      <div className="container py-4">
        <Routes>
          <Route path="/" element={<Dashboard employees={employees} loading={loading} error={error} />} />
          <Route path="/employee" element={<EmployeeForm addEmployee={addEmployee} />} />
        </Routes>
      </div>
    </>
  )
}
