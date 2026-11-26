import { useEffect, useRef, useState } from 'react'

const emptyForm = { name: '', email: '', phone: '', department: '' }

const fields = [
  { name: 'name', label: 'Student Name', type: 'text', placeholder: 'Enter student name' },
  { name: 'email', label: 'Email', type: 'email', placeholder: 'Enter email address' },
  { name: 'phone', label: 'Phone Number', type: 'tel', placeholder: 'Enter phone number' },
  { name: 'department', label: 'Department', type: 'text', placeholder: 'Enter department' },
]

function validate(data, students, currentId) {
  const errors = {}

  fields.forEach(({ name, label }) => {
    if (!data[name]) errors[name] = `${label} is required.`
  })

  if (data.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
    errors.email = 'Enter a valid email address.'
  } else if (
    students.some(
      (student) =>
        student.id !== currentId &&
        student.email.toLowerCase() === data.email.toLowerCase(),
    )
  ) {
    errors.email = 'A student with this email already exists.'
  }

  const digits = data.phone.replace(/\D/g, '')
  if (data.phone && (!/^\+?[\d\s-]+$/.test(data.phone) || digits.length < 7 || digits.length > 15)) {
    errors.phone = 'Enter a valid phone number (7 to 15 digits).'
  }

  return errors
}

export default function StudentForm({ student, students, onSave, onCancel }) {
  const [form, setForm] = useState(student ?? emptyForm)
  const [errors, setErrors] = useState({})
  const firstInput = useRef(null)
  const isEditing = Boolean(student)

  // When editing, focus the first field (this also scrolls the form into view).
  useEffect(() => {
    if (isEditing) firstInput.current.focus()
  }, [isEditing])

  function handleChange(event) {
    const { name, value } = event.target
    setForm({ ...form, [name]: value })
    setErrors({ ...errors, [name]: undefined })
  }

  function handleSubmit(event) {
    event.preventDefault()

    const data = {
      name: form.name.trim(),
      email: form.email.trim(),
      phone: form.phone.trim(),
      department: form.department.trim(),
    }

    const newErrors = validate(data, students, student?.id)
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors)
      return
    }

    onSave(data)
    setForm(emptyForm)
    setErrors({})
  }

  return (
    <form className="card form" onSubmit={handleSubmit} noValidate>
      <h2>{isEditing ? 'Edit Student' : 'Add Student'}</h2>

      {fields.map(({ name, label, type, placeholder }, index) => (
        <div className="field" key={name}>
          <label htmlFor={name}>{label}</label>
          <input
            ref={index === 0 ? firstInput : null}
            id={name}
            name={name}
            type={type}
            placeholder={placeholder}
            value={form[name]}
            onChange={handleChange}
            aria-invalid={Boolean(errors[name])}
            aria-describedby={errors[name] ? `${name}-error` : undefined}
          />
          {errors[name] && (
            <span className="error" id={`${name}-error`} role="alert">
              {errors[name]}
            </span>
          )}
        </div>
      ))}

      <div className="actions">
        <button type="submit" className="btn btn-primary">
          {isEditing ? 'Update Student' : 'Submit'}
        </button>
        {isEditing && (
          <button type="button" className="btn" onClick={onCancel}>
            Cancel
          </button>
        )}
      </div>
    </form>
  )
}
