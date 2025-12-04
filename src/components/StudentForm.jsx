import { useEffect, useState } from "react";

const emptyForm = {
    name: "",
    email: "",
    age: "",
    rollno: "",
    gender: "",
    department_id: "",
    course_id: "",
    specialization_id: "",
    year_id: "",
    semester_id: ""
};

export default function StudentForm({
    onCreate,
    onUpdate,
    editingStudent,
    onCancelEdit,
    isDark,
    cardBg,
    subtleBorder,
    lookups
}) {
    const [form, setForm] = useState(emptyForm);

    useEffect(() => {
        if (editingStudent) {
            setForm({
                name: editingStudent.name,
                email: editingStudent.email,
                age: editingStudent.age,
                rollno: editingStudent.rollno,
                gender: editingStudent.gender || "",
                department_id: editingStudent.department_id || "",
                course_id: editingStudent.course_id || "",
                specialization_id: editingStudent.specialization_id || "",
                year_id: editingStudent.year_id || "",
                semester_id: editingStudent.semester_id || ""
            });
        } else {
            const autoRoll = "ROLL-" + Date.now().toString().slice(-6);
            setForm({ ...emptyForm, rollno: autoRoll });
        }
    }, [editingStudent]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setForm((prev) => ({
            ...prev,
            [name]: name === "age" ? value.replace(/\D/g, "") : value
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        if (!form.name || !form.email || !form.course_id || !form.age) {
            alert("Please fill all required fields");
            return;
        }

        const payload = {
            ...form,
            age: Number(form.age)
        };

        if (editingStudent) {
            onUpdate(editingStudent.id, payload);
        } else {
            onCreate(payload);

            // reset after adding
            const autoRoll = "ROLL-" + Date.now().toString().slice(-6);
            setForm({ ...emptyForm, rollno: autoRoll });
        }
    };

    const handleCancel = () => {
        setForm(emptyForm);
        onCancelEdit();
    };

    // Dropdown shared style
    const selectClass = `
        w-full rounded-xl border border-slate-300/70 px-3 py-2 outline-none
        bg-white dark:bg-slate-700 
        text-slate-900 dark:text-slate-100
        focus:ring-2 focus:ring-sky-500 focus:border-sky-500
    `;

    return (
        <div className={`${cardBg} border ${subtleBorder} rounded-2xl shadow-sm p-6 mb-6`}>
            <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg md:text-xl font-semibold">
                    {editingStudent ? "Edit Student" : "Add New Student"}
                </h2>

                {editingStudent && (
                    <span className="text-xs px-2 py-1 rounded-full bg-amber-100 text-amber-700">
                        Editing ID #{editingStudent.id}
                    </span>
                )}
            </div>

            <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">

                {/* Name */}
                <div>
                    <label className="block text-xs font-semibold text-slate-500 mb-1">Full Name</label>
                    <input
                        name="name"
                        value={form.name}
                        onChange={handleChange}
                        className="w-full rounded-xl border border-slate-300/70 px-3 py-2 outline-none 
                                   focus:ring-2 focus:ring-sky-500 bg-transparent"
                        placeholder="John Doe"
                    />
                </div>

                {/* Email */}
                <div>
                    <label className="block text-xs font-semibold text-slate-500 mb-1">Email</label>
                    <input
                        name="email"
                        type="email"
                        value={form.email}
                        onChange={handleChange}
                        className="w-full rounded-xl border border-slate-300/70 px-3 py-2 outline-none 
                                   focus:ring-2 focus:ring-sky-500 bg-transparent"
                        placeholder="john@example.com"
                    />
                </div>

                {/* Gender */}
                <div>
                    <label className="block text-xs font-semibold text-slate-500 mb-1">Gender</label>
                    <select
                        name="gender"
                        value={form.gender}
                        onChange={handleChange}
                        className={selectClass}
                    >
                        <option value="">-- Select Gender --</option>
                        <option value="Male">Male</option>
                        <option value="Female">Female</option>
                        <option value="Other">Other</option>
                    </select>
                </div>

                {/* Roll No */}
                <div>
                    <label className="block text-xs font-semibold text-slate-500 mb-1">Roll Number</label>
                    <input
                        name="rollno"
                        value={form.rollno}
                        readOnly
                        className="w-full rounded-xl border border-slate-300/70 px-3 py-2 
                                   bg-slate-100 text-slate-600 cursor-not-allowed"
                    />
                </div>

                {/* Department FK */}
                <div>
                    <label className="block text-xs font-semibold text-slate-500 mb-1">Department</label>
                    <select
                        name="department_id"
                        value={form.department_id}
                        onChange={handleChange}
                        className={selectClass}
                    >
                        <option value="">-- Select Department --</option>
                        {lookups.departments.map((d) => (
                            <option key={d.id} value={d.id}>{d.name}</option>
                        ))}
                    </select>
                </div>

                {/* Course FK */}
                <div>
                    <label className="block text-xs font-semibold text-slate-500 mb-1">Course (Degree)</label>
                    <select
                        name="course_id"
                        value={form.course_id}
                        onChange={handleChange}
                        className={selectClass}
                    >
                        <option value="">-- Select Course --</option>
                        {lookups.courses.map((c) => (
                            <option key={c.id} value={c.id}>{c.name}</option>
                        ))}
                    </select>
                </div>

                {/* Specialization FK */}
                <div>
                    <label className="block text-xs font-semibold text-slate-500 mb-1">Specialization</label>
                    <select
                        name="specialization_id"
                        value={form.specialization_id}
                        onChange={handleChange}
                        className={selectClass}
                    >
                        <option value="">-- Select Specialization --</option>
                        {lookups.specializations.map((s) => (
                            <option key={s.id} value={s.id}>{s.name}</option>
                        ))}
                    </select>
                </div>

                {/* Year FK */}
                <div>
                    <label className="block text-xs font-semibold text-slate-500 mb-1">Year</label>
                    <select
                        name="year_id"
                        value={form.year_id}
                        onChange={handleChange}
                        className={selectClass}
                    >
                        <option value="">-- Select Year --</option>
                        {lookups.years.map((y) => (
                            <option key={y.id} value={y.id}>{y.year_name}</option>
                        ))}
                    </select>
                </div>

                {/* Semester FK */}
                <div>
                    <label className="block text-xs font-semibold text-slate-500 mb-1">Semester</label>
                    <select
                        name="semester_id"
                        value={form.semester_id}
                        onChange={handleChange}
                        className={selectClass}
                    >
                        <option value="">-- Select Semester --</option>
                        {lookups.semesters.map((s) => (
                            <option key={s.id} value={s.id}>{s.sem_name}</option>
                        ))}
                    </select>
                </div>

                {/* Age */}
                <div>
                    <label className="block text-xs font-semibold text-slate-500 mb-1">Age</label>
                    <input
                        name="age"
                        value={form.age}
                        onChange={handleChange}
                        placeholder="20"
                        className="w-full rounded-xl border border-slate-300/70 px-3 py-2 outline-none focus:ring-2 focus:ring-sky-500 bg-transparent"
                    />
                </div>

                {/* Buttons */}
                <div className="md:col-span-2 flex gap-3 mt-2">
                    <button
                        type="submit"
                        className="inline-flex items-center justify-center rounded-xl px-4 py-2 
                                   text-sm font-medium bg-sky-600 text-white hover:bg-sky-700 transition"
                    >
                        {editingStudent ? "Update Student" : "Add Student"}
                    </button>

                    {editingStudent && (
                        <button
                            type="button"
                            onClick={handleCancel}
                            className="inline-flex items-center justify-center rounded-xl px-4 py-2 
                                       text-sm font-medium border border-slate-300 text-slate-700 hover:bg-slate-100 transition"
                        >
                            Cancel
                        </button>
                    )}
                </div>
            </form>
        </div>
    );
}
