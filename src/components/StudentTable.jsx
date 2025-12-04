// frontend/src/components/StudentTable.jsx

export default function StudentTable({
    students,
    allCount,
    onEdit,
    onDelete,
    loading,
    isDark,
}) {
    if (loading) {
        return (
            <div className="bg-white dark:bg-slate-800 rounded-2xl shadow p-6">
                <p className="text-slate-500 dark:text-slate-300">Loading students...</p>
            </div>
        );
    }

    if (!students.length) {
        return (
            <div className="bg-white dark:bg-slate-800 rounded-2xl shadow p-6">
                <p className="text-slate-500 dark:text-slate-300">No students found.</p>
            </div>
        );
    }

    return (
        <div className="bg-white dark:bg-slate-800 rounded-2xl shadow overflow-x-auto">
            <table className="min-w-max w-full text-sm">

                <thead className={`${isDark ? "bg-slate-700 text-slate-200" : "bg-slate-100 text-slate-700"}`}>
                    <tr>
                        <th className="px-4 py-3 font-semibold">ID</th>
                        <th className="px-4 py-3 font-semibold">Roll No</th>
                        <th className="px-4 py-3 font-semibold">Name</th>
                        <th className="px-4 py-3 font-semibold">Email</th>
                        <th className="px-4 py-3 font-semibold">Gender</th>
                        <th className="px-4 py-3 font-semibold">Department</th>
                        <th className="px-4 py-3 font-semibold">Course</th>
                        <th className="px-4 py-3 font-semibold">Specialization</th>
                        <th className="px-4 py-3 font-semibold">Year</th>
                        <th className="px-4 py-3 font-semibold">Semester</th>
                        <th className="px-4 py-3 font-semibold">Age</th>
                        <th className="px-4 py-3 font-semibold text-right">Actions</th>
                    </tr>
                </thead>

                <tbody>
                    {students.map((s, idx) => (
                        <tr
                            key={s.id}
                            className={`transition ${isDark
                                    ? idx % 2 === 0 ? "bg-slate-800" : "bg-slate-700"
                                    : idx % 2 === 0 ? "bg-white" : "bg-slate-50"
                                } hover:bg-sky-50 dark:hover:bg-slate-600`}
                        >
                            <td className="px-4 py-3">{s.id}</td>
                            <td className="px-4 py-3">{s.rollno}</td>
                            <td className="px-4 py-3">{s.name}</td>
                            <td className="px-4 py-3">{s.email}</td>
                            <td className="px-4 py-3">{s.gender}</td>

                            {/* THE FIX — joined fields */}
                            <td className="px-4 py-3">{s.department_name}</td>
                            <td className="px-4 py-3">{s.course_name}</td>
                            <td className="px-4 py-3">{s.specialization_name}</td>
                            <td className="px-4 py-3">{s.year_name}</td>
                            <td className="px-4 py-3">{s.semester_name}</td>

                            <td className="px-4 py-3">{s.age}</td>

                            <td className="px-4 py-3 text-right space-x-2">
                                <button
                                    onClick={() => onEdit(s)}
                                    className="px-3 py-1.5 text-xs rounded-lg font-medium bg-blue-600 text-white hover:bg-blue-700"
                                >
                                    Edit
                                </button>

                                <button
                                    onClick={() => {
                                        if (confirm("Delete this student?")) {
                                            onDelete(s.id);
                                        }
                                    }}
                                    className="px-3 py-1.5 text-xs rounded-lg font-medium bg-red-600 text-white hover:bg-red-700"
                                >
                                    Delete
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}
