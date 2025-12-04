// frontend/src/App.jsx
import { useEffect, useState } from 'react';
import axios from 'axios';
import StudentForm from './components/StudentForm';
import StudentTable from './components/StudentTable';

const API_URL = 'https://student-site-backend.onrender.com/api/students';
const LOOKUP_URL = 'https://student-site-backend.onrender.com/api/lookups';

function App() {
  const [students, setStudents] = useState([]);
  const [editingStudent, setEditingStudent] = useState(null);
  const [loading, setLoading] = useState(false);

  const [search, setSearch] = useState('');
  const [courseFilter, setCourseFilter] = useState('');
  const [sortBy, setSortBy] = useState('id-desc');

  const [isDark, setIsDark] = useState(false);

  // Lookup master data
  const [lookups, setLookups] = useState({
    departments: [],
    courses: [],
    specializations: [],
    years: [],
    semesters: []
  });

  // Fetch Lookup Data
  const fetchLookups = async () => {
    try {
      const [d, c, s, y, sm] = await Promise.all([
        axios.get(LOOKUP_URL + "/departments"),
        axios.get(LOOKUP_URL + "/courses"),
        axios.get(LOOKUP_URL + "/specializations"),
        axios.get(LOOKUP_URL + "/years"),
        axios.get(LOOKUP_URL + "/semesters")
      ]);

      setLookups({
        departments: d.data,
        courses: c.data,
        specializations: s.data,
        years: y.data,
        semesters: sm.data
      });

    } catch (err) {
      console.error("Lookup fetch failed:", err);
    }
  };

  // Fetch Students
  const fetchStudents = async () => {
    try {
      setLoading(true);
      const res = await axios.get(API_URL);
      setStudents(res.data);
    } catch (err) {
      console.error("Error fetching students", err);
      alert("Error fetching students. Check backend server.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLookups();
    fetchStudents();
  }, []);

  // CREATE STUDENT
  const handleCreateStudent = async (data) => {
    try {
      await axios.post(API_URL, data);
      await fetchStudents();
    } catch (err) {
      console.error("Error creating student", err);
      alert(err.response?.data?.message || "Error creating student");
    }
  };

  // UPDATE STUDENT
  const handleUpdateStudent = async (id, data) => {
    try {
      await axios.put(`${API_URL}/${id}`, data);
      await fetchStudents();
      setEditingStudent(null);
    } catch (err) {
      console.error("Error updating student", err);
      alert(err.response?.data?.message || "Error updating student");
    }
  };

  // DELETE STUDENT
  const handleDeleteStudent = async (id) => {
    try {
      await axios.delete(`${API_URL}/${id}`);
      await fetchStudents();
    } catch (err) {
      console.error("Error deleting student", err);
      alert(err.response?.data?.message || "Error deleting student");
    }
  };

  const handleEditClick = (student) => {
    setEditingStudent(student);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleCancelEdit = () => {
    setEditingStudent(null);
  };

  const toggleTheme = () => setIsDark(prev => !prev);

  // Search + Filter + Sort
  const filteredStudents = students
    .filter((s) => {
      const q = search.toLowerCase();

      const matchesSearch =
        s.name.toLowerCase().includes(q) ||
        s.email.toLowerCase().includes(q) ||
        (s.course_name && s.course_name.toLowerCase().includes(q));

      const matchesCourse =
        !courseFilter || s.course_name === courseFilter;

      return matchesSearch && matchesCourse;
    })
    .sort((a, b) => {
      switch (sortBy) {
        case 'name-asc': return a.name.localeCompare(b.name);
        case 'name-desc': return b.name.localeCompare(a.name);
        case 'age-asc': return a.age - b.age;
        case 'age-desc': return b.age - a.age;
        case 'id-asc': return a.id - b.id;
        case 'id-desc':
        default: return b.id - a.id;
      }
    });

  const appBg = isDark ? 'bg-slate-900 text-slate-100' : 'bg-slate-100 text-slate-900';
  const cardBg = isDark ? 'bg-slate-800' : 'bg-white';
  const subtleBorder = isDark ? 'border-slate-700' : 'border-slate-200';

  return (
    <div className={`min-h-screen flex ${appBg} transition-colors`}>

      {/* Sidebar */}
      <aside className={`hidden md:flex flex-col w-64 px-6 py-8 border-r ${subtleBorder} ${isDark ? 'bg-slate-950' : 'bg-white'}`}>
        <div className="mb-8">
          <div className="flex items-center gap-2">
            <div className="h-9 w-9 rounded-2xl bg-sky-500 flex items-center justify-center text-white text-lg font-bold">
              SM
            </div>
            <div>
              <div className="font-semibold text-sm">Student Manager</div>
              <div className="text-xs text-slate-500">Fullstack CRUD • MySQL</div>
            </div>
          </div>
        </div>
      </aside>

      {/* Main content */}
      <main className="flex-1 px-4 py-6 md:px-8 md:py-10">
        <div className="max-w-5xl mx-auto">

          {/* Top bar */}
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-3xl font-bold tracking-tight">Student Management System</h1>
              <p className="text-sm text-slate-500 mt-1">Simple CRUD app using React, Node, Express & MySQL</p>
            </div>

            <button
              onClick={toggleTheme}
              className={`inline-flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-medium border ${subtleBorder} ${isDark ? 'bg-slate-900' : 'bg-white'}`}
            >
              <span>{isDark ? "☀️ Light" : "🌙 Dark"}</span>
            </button>
          </div>

          {/* Search & Filters */}
          <div className={`${cardBg} border ${subtleBorder} rounded-2xl p-4 mb-6 flex flex-col md:flex-row gap-4 items-end`}>

            {/* Search */}
            <div className="flex-1 w-full">
              <label className="text-xs font-semibold text-slate-500 block mb-1">Search</label>
              <input
                className="w-full rounded-xl border border-slate-300/70 px-3 py-2 text-sm outline-none bg-transparent"
                placeholder="Search by name, email, or course..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>

            {/* Course Filter */}
            <div>
              <label className="text-xs font-semibold text-slate-500 block mb-1">Course</label>
              <select
                className="rounded-xl border border-slate-300/70 px-3 py-2 text-sm bg-transparent"
                value={courseFilter}
                onChange={(e) => setCourseFilter(e.target.value)}
              >
                <option value="">All</option>
                {lookups.courses.map((c) => (
                  <option key={c.id} value={c.name}>{c.name}</option>
                ))}
              </select>
            </div>

            {/* SORT */}
            <div>
              <label className="text-xs font-semibold text-slate-500 block mb-1">Sort by</label>
              <select
                className="rounded-xl border border-slate-300/70 px-3 py-2 text-sm bg-transparent"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
              >
                <option value="id-desc">Latest first</option>
                <option value="id-asc">Oldest first</option>
                <option value="name-asc">Name A → Z</option>
                <option value="name-desc">Name Z → A</option>
                <option value="age-asc">Age low → high</option>
                <option value="age-desc">Age high → low</option>
              </select>
            </div>
          </div>

          {/* Student Form */}
          <StudentForm
            onCreate={handleCreateStudent}
            onUpdate={handleUpdateStudent}
            editingStudent={editingStudent}
            onCancelEdit={handleCancelEdit}
            lookups={lookups}
            isDark={isDark}
            cardBg={cardBg}
            subtleBorder={subtleBorder}
          />

          {/* Student Table */}
          <StudentTable
            students={filteredStudents}
            onEdit={handleEditClick}
            onDelete={handleDeleteStudent}
            loading={loading}
            isDark={isDark}
          />

        </div>
      </main>
    </div>
  );
}

export default App;
