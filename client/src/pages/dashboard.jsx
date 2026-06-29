export default function Dashboard() {
  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">
        Dashboard
      </h1>

      <div className="grid grid-cols-3 gap-6">
        <div className="bg-white rounded-xl shadow p-6">
          <h2 className="text-gray-500">Class</h2>
          <p className="text-3xl font-bold mt-2"></p>
        </div>

        <div className="bg-white rounded-xl shadow p-6">
          <h2 className="text-gray-500">Student</h2>
          <p className="text-3xl font-bold mt-2"></p>
        </div>

        <div className="bg-white rounded-xl shadow p-6">
          <h2 className="text-gray-500">Teacher</h2>
          <p className="text-3xl font-bold mt-2"></p>
        </div>

       
      </div>
    </div>
  );
}