import React, { useEffect, useState } from "react";
import "./App.css";

function App() {
	const [students, setStudents] = useState([]);
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState("");
	const [activePage, setActivePage] = useState("overview");

	const fetchStudents = async () => {
		try {
			setLoading(true);
			setError("");

			const response = await fetch("http://localhost:5000/api/students");

			if (!response.ok) {
				throw new Error("Unable to fetch students");
			}

			const data = await response.json();
			setStudents(data);
		} catch (err) {
			setError(err.message);
		} finally {
			setLoading(false);
		}
	};

	useEffect(() => {
		fetchStudents();
	}, []);

	const departments = [...new Set(students.map((s) => s.department))];

	return (
		<div className="app">
			{/* SIDEBAR */}
			<aside className="sidebar">
				<h2>✦ STUDENTOS</h2>
				<p>MANAGEMENT SUITE</p>

				<h4>WORKSPACE</h4>

				<div
					className={activePage === "overview" ? "active" : "menu-item"}
					onClick={() => setActivePage("overview")}
				>
					▣ Overview
				</div>

				<div
					className={activePage === "students" ? "active" : "menu-item"}
					onClick={() => setActivePage("students")}
				>
					♙ Students
				</div>
			</aside>

			{/* MAIN CONTENT */}
			<main className="main-content">
				<header className="topbar">
					<span>ACADEMIC MANAGEMENT / 2026</span>

					<button onClick={fetchStudents}>↻ Refresh records</button>
				</header>

				{activePage === "overview" && (
					<section>
						<h1>Overview</h1>
						<p>A clear view of your student community.</p>

						<div className="hero-card">
							<h3>YOUR CAMPUS AT A GLANCE</h3>
							<h1>Good work starts with great organisation.</h1>
							<p>
								Keep student information organised,
								accessible and up to date.
							</p>

							<span
								onClick={() => setActivePage("students")}
								style={{ cursor: "pointer" }}
							>
								Explore student directory ↗
							</span>
						</div>

						<div className="stats-grid">
							<div className="stat-card">
								<h3>TOTAL STUDENTS</h3>
								<h2>{students.length}</h2>
								<p>All registered records</p>
							</div>

							<div className="stat-card">
								<h3>NEW THIS YEAR</h3>
								<h2>{students.length}</h2>
								<p>Records returned by API</p>
							</div>

							<div className="stat-card">
								<h3>DEPARTMENTS</h3>
								<h2>{departments.length}</h2>
								<p>Departments represented</p>
							</div>

							<div className="stat-card">
								<h3>RECORD STATUS</h3>
								<h2 style={{ color: "#8fd4ad" }}>
									{error ? "Error" : "Active"}
								</h2>
								<p>Backend connection</p>
							</div>
						</div>

						<h2>Recently registered</h2>

						{loading ? (
							<p>Loading students...</p>
						) : error ? (
							<p>{error}</p>
						) : (
							<StudentTable students={students} />
						)}
					</section>
				)}

				{activePage === "students" && (
					<section>
						<h1>Students Directory</h1>
						<p>View all registered student information.</p>

						<div className="hero-card">
							<h2>Student Records</h2>
							<p>Total registered students: {students.length}</p>
						</div>

						{loading ? (
							<p>Loading students...</p>
						) : error ? (
							<p style={{ color: "salmon" }}>{error}</p>
						) : (
							<StudentTable students={students} />
						)}
					</section>
				)}
			</main>
		</div>
	);
}

function StudentTable({ students }) {
	return (
		<div className="table-container">
			<table>
				<thead>
					<tr>
						<th>ID</th>
						<th>STUDENT NAME</th>
						<th>ROLL NUMBER</th>
						<th>DEPARTMENT</th>
						<th>YEAR</th>
					</tr>
				</thead>

				<tbody>
					{students.length === 0 ? (
						<tr>
							<td colSpan="5">No student records found.</td>
						</tr>
					) : (
						students.map((student) => (
							<tr key={student.id}>
								<td>{student.id}</td>
								<td>{student.name}</td>
								<td>{student.rollNumber}</td>
								<td>{student.department}</td>
								<td>{student.year}</td>
							</tr>
						))
					)}
				</tbody>
			</table>
		</div>
	);
}

export default App;
