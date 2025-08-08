import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

const Index = () => {
  const [student, setStudent] = useState([]);

  // Fetch all students from the API
  const FetchStudent = async () => {
    try {
      const response = await axios.get("http://127.0.0.1:8000/api/student/");
      if (response.status === 200) {
        setStudent(response.data);
      }
    } catch (error) {
      console.error("Error fetching students:", error.response?.data || error.message);
    }
  };

  // Delete a student by ID
  const DeleteStudent = async (id) => {
    try {
      await axios.delete(`http://127.0.0.1:8000/api/student/${id}/`);
      FetchStudent(); // Refresh list after deletion
    } catch (error) {
      console.error("Failed to delete student:", error.response?.data || error.message);
    }
  };

  // Fetch student list on first render
  useEffect(() => {
    FetchStudent();
  }, []);

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-3xl font-bold text-gray-800">Student Information</h1>
        <Link
          to="/add"
          className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition shadow"
        >
          Add Student
        </Link>
      </div>

      {/* Student Table */}
      <div className="overflow-x-auto bg-white rounded-lg shadow">
        <table className="min-w-full table-auto text-sm text-left">
          <thead className="bg-gray-200 text-gray-700 uppercase text-xs">
            <tr>
              <th className="px-6 py-3">Id</th>
              <th className="px-6 py-3">Name</th>
              <th className="px-6 py-3">Faculty</th>
              <th className="px-6 py-3">Address</th>
              <th className="px-6 py-3">Age</th>
              <th className="px-6 py-3">Action</th>
            </tr>
          </thead>
          <tbody className="text-gray-800">
            {student.map((std) => (
              <tr key={std.id} className="border-b hover:bg-gray-50 transition">
                <td className="px-6 py-4">{std.id}</td>
                <td className="px-6 py-4">{std.name}</td>
                <td className="px-6 py-4">{std.faculty}</td>
                <td className="px-6 py-4">{std.address}</td>
                <td className="px-6 py-4">{std.age}</td>
                <td className="px-6 py-4 space-x-2">
                   <Link
                      to={`/edit/${std.id}`}
                      className="px-3 py-1 bg-green-500 text-white text-sm rounded hover:bg-green-600 transition"
                    >
                      Edit
                    </Link>
                  <button
                    onClick={() => DeleteStudent(std.id)}
                    className="px-3 py-1 bg-red-500 text-white text-sm rounded hover:bg-red-600 transition"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
            {student.length === 0 && (
              <tr>
                <td colSpan="6" className="px-6 py-4 text-center text-gray-500">
                  No students found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Index;
