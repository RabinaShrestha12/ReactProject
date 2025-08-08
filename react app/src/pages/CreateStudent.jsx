import React from 'react';
import axios from 'axios';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const CreateStudent = () => {
  const navigate = useNavigate(); // ✅ Correct use of useNavigate
  const [student, setStudent] = useState({
    name: '',
    address: '',
    age: '',
    faculty: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setStudent({
      ...student,
      [name]: value,
    });
  };

  const CreateStudent = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post('http://127.0.0.1:8000/api/student/', student);
      if (response.status === 201) {
        navigate('/');
      }
    } catch (error) {
      console.error('Failed to create student:', error.response?.data || error.message);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
      <div className="bg-white shadow-lg rounded-lg w-full max-w-xl p-6 md:p-8">
        <h2 className="text-2xl font-semibold text-gray-800 mb-6 text-center">
          Create Student
        </h2>
        <form onSubmit={CreateStudent} className="space-y-5">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="relative">
              <input
                type="text"
                name="name"
                onChange={handleChange}
                required
                className="peer w-full border border-gray-300 rounded-md px-4 py-2 text-gray-900 placeholder-transparent focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                placeholder="Name"
              />
              <label
                htmlFor="name"
                className="absolute left-4 top-2 text-gray-500 text-sm transition-all peer-placeholder-shown:top-2.5 peer-placeholder-shown:text-base peer-placeholder-shown:text-gray-400 peer-focus:top-0 peer-focus:text-sm peer-focus:text-blue-600"
              >
                Name
              </label>
            </div>

            <div className="relative">
              <input
                type="text"
                name="address"
                onChange={handleChange}
                required
                className="peer w-full border border-gray-300 rounded-md px-4 py-2 text-gray-900 placeholder-transparent focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                placeholder="Address"
              />
              <label
                htmlFor="address"
                className="absolute left-4 top-2 text-gray-500 text-sm transition-all peer-placeholder-shown:top-2.5 peer-placeholder-shown:text-base peer-placeholder-shown:text-gray-400 peer-focus:top-0 peer-focus:text-sm peer-focus:text-blue-600"
              >
                Address
              </label>
            </div>

            <div className="relative">
              <input
                type="number"
                name="age"
                onChange={handleChange}
                required
                className="peer w-full border border-gray-300 rounded-md px-4 py-2 text-gray-900 placeholder-transparent focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                placeholder="Age"
              />
              <label
                htmlFor="age"
                className="absolute left-4 top-2 text-gray-500 text-sm transition-all peer-placeholder-shown:top-2.5 peer-placeholder-shown:text-base peer-placeholder-shown:text-gray-400 peer-focus:top-0 peer-focus:text-sm peer-focus:text-blue-600"
              >
                Age
              </label>
            </div>

            <div className="relative">
              <input
                type="text"
                name="faculty"
                onChange={handleChange}
                required
                className="peer w-full border border-gray-300 rounded-md px-4 py-2 text-gray-900 placeholder-transparent focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                placeholder="Faculty"
              />
              <label
                htmlFor="faculty"
                className="absolute left-4 top-2 text-gray-500 text-sm transition-all peer-placeholder-shown:top-2.5 peer-placeholder-shown:text-base peer-placeholder-shown:text-gray-400 peer-focus:top-0 peer-focus:text-sm peer-focus:text-blue-600"
              >
                Faculty
              </label>
            </div>
          </div>

          <div className="pt-4">
            <button
              type="submit"
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 rounded-md transition duration-200"
            >
              Submit
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreateStudent;
