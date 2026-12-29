import express from "express";
import cors from "cors";

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

// Student records
let students = [
	{
		id: 1,
		name: "Vidyasri",
		rollNumber: "101",
		department: "Computer Science",
		year: "2026"
	},
	{
		id: 2,
		name: "Student 2",
		rollNumber: "102",
		department: "Information Technology",
		year: "2026"
	}
];

// Test route
app.get("/", (req, res) => {
	res.send("Student Management Server is running!");
});

// Get all students
app.get("/api/students", (req, res) => {
	res.json(students);
});

// Add a new student
app.post("/api/students", (req, res) => {
	const { name, rollNumber, department, year } = req.body;

	if (!name || !rollNumber || !department || !year) {
		return res.status(400).json({
			message: "Please fill in all student details."
		});
	}

	const existingStudent = students.find(
		student => student.rollNumber === rollNumber
	);

	if (existingStudent) {
		return res.status(409).json({
			message: "Roll number already exists."
		});
	}

	const newStudent = {
		id: students.length
			? Math.max(...students.map(s => s.id)) + 1
			: 1,
		name,
		rollNumber,
		department,
		year
	};

	students.push(newStudent);

	res.status(201).json({
		message: "Student added successfully!",
		student: newStudent
	});
});
// Delete student
app.delete("/api/students/:id", (req, res) => {
    const id = Number(req.params.id);

    students = students.filter(student => student.id !== id);

    res.json({ message: "Student deleted successfully!" });
});
// Start server
app.listen(PORT, () => {
	console.log(
		`Server running at http://localhost:${PORT}`
	);
});
