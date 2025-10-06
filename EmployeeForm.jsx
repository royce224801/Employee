import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'

export default function EmployeeForm({ addEmployee }) {
  const [form, setForm] = useState({ name: '', designation: '', location: '', salary: '' })
  const [errors, setErrors] = useState({})
  const navigate = useNavigate()

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm(prev => ({ ...prev, [name]: value }))
  }

  const validate = () => {
    const errs = {}
    if (!form.name.trim()) errs.name = 'Name is required'
    if (!form.designation.trim()) errs.designation = 'Designation is required'
    if (!form.location.trim()) errs.location = 'Location is required'
    if (!form.salary.trim()) errs.salary = 'Salary is required'
    else if (isNaN(Number(form.salary)) || Number(form.salary) < 0) errs.salary = 'Salary must be a positive number'
    setErrors(errs)
    return Object.keys(errs).length === 0
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!validate()) return

    // generate a simple email for the new employee (example)
    const email = `${form.name.toLowerCase().replace(/\s+/g, '.')}@example.com`

    addEmployee({
      name: form.name,
      email,
      designation: form.designation,
      location: form.location,
      salary: Number(form.salary)
    })

    navigate('/')
  }

  return (
    <div className="card mx-auto" style={{ maxWidth: 700 }}>
      <div className="card-body">
        <h3 className="card-title mb-3">Add Employee</h3>
        <form onSubmit={handleSubmit} noValidate>
          <div className="mb-3">
            <label className="form-label">Name</label>
            <input name="name" value={form.name} onChange={handleChange} className={`form-control ${errors.name ? 'is-invalid' : ''}`} />
            {errors.name && <div className="invalid-feedback">{errors.name}</div>}
          </div>

          <div className="mb-3">
            <label className="form-label">Designation</label>
            <input name="designation" value={form.designation} onChange={handleChange} className={`form-control ${errors.designation ? 'is-invalid' : ''}`} />
            {errors.designation && <div className="invalid-feedback">{errors.designation}</div>}
          </div>

          <div className="mb-3">
            <label className="form-label">Location</label>
            <input name="location" value={form.location} onChange={handleChange} className={`form-control ${errors.location ? 'is-invalid' : ''}`} />
            {errors.location && <div className="invalid-feedback">{errors.location}</div>}
          </div>

          <div className="mb-3">
            <label className="form-label">Salary</label>
            <input name="salary" value={form.salary} onChange={handleChange} className={`form-control ${errors.salary ? 'is-invalid' : ''}`} />
            {errors.salary && <div className="invalid-feedback">{errors.salary}</div>}
          </div>

          <div className="d-flex justify-content-between">
            <button type="button" className="btn btn-secondary" onClick={() => navigate('/')}>Cancel</button>
            <button type="submit" className="btn btn-primary">Add Employee</button>
          </div>
        </form>
      </div>
    </div>
  )
}
