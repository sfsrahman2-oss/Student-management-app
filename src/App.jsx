import { useState } from 'react'
import StudentForm from './components/StudentForm.jsx'
import StudentList from './components/StudentList.jsx'
import useLocalStorage from './hooks/useLocalStorage.js'

export default function App() {
  const [students, setStudents] = useLocalStorage('students')
  const [editingId, setEditingId] = useState(null)
  const [search, setSearch] = useState('')

  const editingStudent = students.find((student) => student.id === editingId)

  const query = search.trim().toLowerCase()
  const filteredStudents = students.filter((student) =>
    student.name.toLowerCase().includes(query),
  )

  // Adds a new student, or updates the one being edited.
  function handleSave(data) {
    if (editingStudent) {
      setStudents(
        students.map((student) =>
          student.id === editingId ? { ...data, id: editingId } : student,
        ),
      )
      setEditingId(null)
    } else {
      const id = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`
      setStudents([...students, { ...data, id }])
      setSearch('') // so the new student is visible in the list
    }
  }

  function handleDelete(id) {
    const student = students.find((item) => item.id === id)
    if (!window.confirm(`Delete ${student.name}?`)) return

    setStudents(students.filter((item) => item.id !== id))
    if (id === editingId) setEditingId(null)
  }

  return (
    <div className="container">
      <header className="header">
        <h1>Student Management App</h1>
        <p className="total">
          Total Students: <strong>{students.length}</strong>
        </p>
      </header>

      <main className="layout">
        {/* The key resets the form when we switch between add and edit */}
        <StudentForm
          key={editingId ?? 'new'}
          student={editingStudent}
          students={students}
          onSave={handleSave}
          onCancel={() => setEditingId(null)}
        />

        <section className="card">
          <h2>Student List</h2>
          <input
            type="search"
            className="search"
            placeholder="Search by name..."
            aria-label="Search students by name"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
          <StudentList
            students={filteredStudents}
            totalCount={students.length}
            editingId={editingId}
            onEdit={setEditingId}
            onDelete={handleDelete}
          />
        </section>
      </main>
    </div>
  )
}
