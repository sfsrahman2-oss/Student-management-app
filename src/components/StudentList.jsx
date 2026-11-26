export default function StudentList({ students, totalCount, editingId, onEdit, onDelete }) {
  if (students.length === 0) {
    return (
      <p className="empty">
        {totalCount === 0
          ? 'No students yet. Add your first student using the form.'
          : 'No student matches your search.'}
      </p>
    )
  }

  return (
    <div className="table-wrapper">
      <table className="table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Phone</th>
            <th>Department</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {students.map((student) => (
            <tr key={student.id} className={student.id === editingId ? 'editing' : ''}>
              {/* data-label is used as the column title on small screens */}
              <td data-label="Name">{student.name}</td>
              <td data-label="Email">{student.email}</td>
              <td data-label="Phone">{student.phone}</td>
              <td data-label="Department">{student.department}</td>
              <td data-label="Actions">
                <div className="actions">
                  <button className="btn btn-small" onClick={() => onEdit(student.id)}>
                    Edit
                  </button>
                  <button className="btn btn-small btn-danger" onClick={() => onDelete(student.id)}>
                    Delete
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
