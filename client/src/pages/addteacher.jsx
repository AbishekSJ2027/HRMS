import { useEffect, useState } from "react";

const initialState = {
  firstName: "",
  lastName: "",
  gender: "",
  dob: "",
  email: "",
  phone: "",
  qualification: "",
  experience: "",
  subject: "",
  address: "",
  joiningDate: "",
  salary: "",
  profileImage: "",
  status: "Active",
};

export default function AddTeacher() {
  const [form, setForm] = useState(initialState);
  const [teachers, setTeachers] = useState([]);

  useEffect(() => {
    fetchTeachers();
  }, []);

  const fetchTeachers = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/get-teacher");
      const data = await res.json();

      if (data.success) {
        setTeachers(data.data);
      }
    } catch (err) {
      console.log(err);
    }
  };

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const res = await fetch(
      "http://localhost:5000/api/create-teacher",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(form),
      }
    );

    const data = await res.json();

    if (data.success) {
      alert("Teacher Added");

      setForm(initialState);

      fetchTeachers();
    } else {
      alert(data.message);
    }
  };

  return (
    <div className="p-8">

  

      <div className="bg-white rounded shadow p-6 mb-8">

        <h2 className="text-2xl font-bold mb-5">
          Add Teacher
        </h2>

       <form onSubmit={handleSubmit} className="grid grid-cols-2 gap-4">

  <input
    type="text"
    name="firstName"
    placeholder="First Name"
    value={form.firstName}
    onChange={handleChange}
    className="border rounded p-2"
    required
  />

  <input
    type="text"
    name="lastName"
    placeholder="Last Name"
    value={form.lastName}
    onChange={handleChange}
    className="border rounded p-2"
    required
  />

  <select
    name="gender"
    value={form.gender}
    onChange={handleChange}
    className="border rounded p-2"
  >
    <option value="">Select Gender</option>
    <option value="Male">Male</option>
    <option value="Female">Female</option>
    <option value="Other">Other</option>
  </select>

  <input
    type="date"
    name="dob"
    value={form.dob}
    onChange={handleChange}
    className="border rounded p-2"
  />

  <input
    type="email"
    name="email"
    placeholder="Email"
    value={form.email}
    onChange={handleChange}
    className="border rounded p-2"
    required
  />

  <input
    type="text"
    name="phone"
    placeholder="Phone Number"
    value={form.phone}
    onChange={handleChange}
    className="border rounded p-2"
  />

  <input
    type="text"
    name="qualification"
    placeholder="Qualification"
    value={form.qualification}
    onChange={handleChange}
    className="border rounded p-2"
  />

  <input
    type="number"
    name="experience"
    placeholder="Experience (Years)"
    value={form.experience}
    onChange={handleChange}
    className="border rounded p-2"
  />

  <input
    type="text"
    name="subject"
    placeholder="Subject"
    value={form.subject}
    onChange={handleChange}
    className="border rounded p-2"
  />

  <textarea
    name="address"
    placeholder="Address"
    value={form.address}
    onChange={handleChange}
    className="border rounded p-2"
  />

  <input
    type="date"
    name="joiningDate"
    value={form.joiningDate}
    onChange={handleChange}
    className="border rounded p-2"
  />

  <input
    type="number"
    name="salary"
    placeholder="Salary"
    value={form.salary}
    onChange={handleChange}
    className="border rounded p-2"
  />

  <input
    type="text"
    name="profileImage"
    placeholder="Profile Image URL"
    value={form.profileImage}
    onChange={handleChange}
    className="border rounded p-2"
  />

  <select
    name="status"
    value={form.status}
    onChange={handleChange}
    className="border rounded p-2"
  >
    <option value="Active">Active</option>
    <option value="Inactive">Inactive</option>
  </select>

  <button
    type="submit"
    className="col-span-2 bg-blue-600 text-white py-3 rounded hover:bg-blue-700"
  >
    Save Teacher
  </button>

</form>
      </div>



      <div className="bg-white rounded shadow p-6">

        <h2 className="text-2xl font-bold mb-5">
          Teacher List
        </h2>

        <table className="w-full border-collapse">

          <thead>

            <tr className="bg-gray-200">

              <th className="p-2">Employee ID</th>
              <th>Name</th>
              <th>Email</th>
              <th>Subject</th>
              <th>Status</th>

            </tr>

          </thead>

          <tbody>

            {teachers.map((teacher) => (

              <tr
                key={teacher._id}
                className="border-b"
              >

                <td className="p-2">{teacher.employeeId}</td>

                <td>
                  {teacher.firstName} {teacher.lastName}
                </td>

                <td>{teacher.email}</td>

                <td>{teacher.subject}</td>

                <td>{teacher.status}</td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>

    </div>
  );
}