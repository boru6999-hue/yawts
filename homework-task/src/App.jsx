import { useState, useEffect } from "react";
import Login from "./components/Login";
import Register from "./components/Register";
import Welcome from "./components/Welcome";
import axios from "axios";

const API_URL = "http://localhost:3001/users";

function App() {
  const [users, setUsers] = useState([]);
  const [user, setUser] = useState(null);
  const [showRegister, setShowRegister] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);


  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      console.log("JSON Server-ээс хэрэглэгчдийг татаж байна...");
      const response = await axios.get(API_URL);
      console.log("✅ Амжилттай:", response.data);
      
      if (Array.isArray(response.data)) {
        setUsers(response.data);
        setError(null);
      } else {
        console.error("Буруу формат:", response.data);
        setError("Server-ээс буруу дата ирлээ");
      }
      setLoading(false);
    } catch (err) {
      console.error("❌ JSON Server холбогдохгүй байна:", err);
      setError("JSON Server холбогдохгүй байна. Эхлүүлсэн эсэхийг шалгана уу!");
      setLoading(false);
    }
  };

  const handleAddUser = async (newUser) => {
    try {
      console.log("JSON Server рүү хэрэглэгч илгээж байна...");
      const response = await axios.post(API_URL, newUser);
      console.log("✅ Амжилттай бүртгэгдлээ:", response.data);
      
      setUsers([...users, response.data]);
      return response.data;
    } catch (err) {
      console.error("❌ Бүртгэлд алдаа гарлаа:", err);
      throw new Error("Бүртгэлд алдаа гарлаа!");
    }
  };


  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center h-screen bg-gray-100">
        <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-blue-600 mb-4"></div>
        <div className="text-xl text-gray-600">Ачааллаж байна...</div>
      </div>
    );
  }


  if (error) {
    return (
      <div className="flex items-center justify-center h-screen bg-red-50">
        <div className="bg-white p-8 rounded-xl shadow-2xl text-center max-w-md">
          <div className="text-6xl mb-4"></div>
          <h1 className="text-2xl font-bold text-red-600 mb-4">Холболтын алдаа</h1>
          <p className="text-gray-700 mb-2">{error}</p>
          <div className="text-sm text-gray-600 bg-gray-50 p-4 rounded-lg mb-6 text-left">
            <p className="font-semibold mb-2">Шалгах зүйлс:</p>
            <ol className="list-decimal list-inside space-y-1">
              <li>JSON Server ажиллаж байгаа эсэх</li>
              <li>Port 3001 дээр ажиллаж байгаа эсэх</li>
              <li>db.json файл байгаа эсэх</li>
            </ol>
          </div>
          <div className="text-xs text-gray-500 bg-blue-50 p-3 rounded mb-4 font-mono text-left">
            json-server --watch db.json --port 3001
          </div>
          <button
            onClick={fetchUsers}
            className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition font-semibold"
          >
             Дахин оролдох
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-blue-50 to-gray-100 p-4">
      {!user ? (
        <div className="flex flex-col items-center">
          <h1 className="text-3xl font-bold text-gray-800 mb-8">
            {showRegister ? "Бүртгүүлэх" : "Нэвтрэх"}
          </h1><div className="flex gap-3 mb-6 bg-white p-2 rounded-lg shadow-md">
            <button 
              onClick={() => setShowRegister(false)} 
              className={`py-2 px-8 rounded-md transition-all font-medium ${
                !showRegister 
                  ? 'bg-blue-600 text-white shadow-lg scale-105' 
                  : 'bg-transparent text-gray-600 hover:bg-gray-100'
              }`}
            >
              Login
            </button>
            <button 
              onClick={() => setShowRegister(true)} 
              className={`py-2 px-8 rounded-md transition-all font-medium ${
                showRegister 
                  ? 'bg-green-600 text-white shadow-lg scale-105' 
                  : 'bg-transparent text-gray-600 hover:bg-gray-100'
              }`}
            >
              Register
            </button>
          </div>

          <div className="text-sm text-gray-600 mb-4 bg-white px-6 py-3 rounded-lg shadow-sm border border-gray-200">
             Бүртгэлтэй: <span className="font-bold text-blue-600">{users.length}</span> Xэрэглэгч
            <span className="ml-3 text-xs text-green-600">🟢 JSON Server холбогдсон</span>
          </div>

          {!showRegister ? (
            <Login users={users} setUser={setUser} />
          ) : (
            <Register 
              users={users} 
              onAddUser={handleAddUser}
              setUser={setUser}
            />
          )}
        </div>
      ) : (
        <Welcome user={user} setUser={setUser} />
      )}
    </div>
  );
}

export default App;