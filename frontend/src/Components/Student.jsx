import { useEffect, useState } from "react";
import axios from "axios";
import "../Components/Student.css";

function Student() {
  const [students, setStudents] = useState([]);

  useEffect(() => {
    const fetchStudents = async () => {
      try {
        const response = await axios.get("http://localhost:5000/students");
        setStudents(response.data);
      } catch (error) {
        console.log(error);
      }
    };

    fetchStudents();
  }, []);

  return (
    <div className="container">
      <h1 className="title">🎓 Student Management System</h1>

      <div className="student-grid">
        {students.map((student) => (
          <div className="student-card" key={student._id}>
            <h2>{student.name}</h2>

            <div className="info">
              <span>📚 Course</span>
              <p>{student.course}</p>
            </div>

            <div className="info">
              <span>📍 City</span>
              <p>{student.city}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Student;

// import { useEffect, useState } from "react";
// import axios from "axios";
// import "../Components/Student.css";

// function Student() {
//   const [students, setStudents] = useState([]);

//   useEffect(() => {
//     const fetchStudents = async () => {
//       try {
//         const response = await axios.get("http://localhost:5000/students");
//         setStudents(response.data);
//       } catch (error) {
//         console.log("Error:", error);
//       }
//     };

//     fetchStudents();
//   }, []);

//   return (
//     <div className="container">
//       <h1 className="title">🎓 Student Management</h1>

//       <div className="student-container">
//         {students.map((student) => (
//           <div className="student-card" key={student.id}>
//             <h2>{student.name}</h2>

//             <p>
//               <strong>Course:</strong> {student.course}
//             </p>

//             <p>
//               <strong>City:</strong> {student.city}
//             </p>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// }

// export default Student;