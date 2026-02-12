import { useState } from "react";

function Register({ users, onAddUser, setUser }) {
    const [name, setName] = useState("");
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const handleRegister = async (e) => {
        e.preventDefault();
        setError("");

        console.log("=== REGISTER ОРОЛДЛОГО ===");
        console.log("Нэр:", name);
        console.log("Username:", username);

        // Validation
        if (!name.trim() || !username.trim() || !password.trim()) {
            setError("Бүх талбарыг бөглөнө үү!");
            return;
        }

        if (username.trim().length < 3) {
            setError("Username 3-аас дээш тэмдэгт байх ёстой!");
            return;
        }

        if (password.length < 4) {
            setError("Password 4-өөс дээш тэмдэгт байх ёстой!");
            return;
        }

        // Давхардсан username шалгах
        const existingUser = users.find(u => u.username.toLowerCase() === username.toLowerCase());
        if (existingUser) {
            setError("Энэ username аль хэдийн бүртгэлтэй байна!");
            return;
        }

        // Шинэ хэрэглэгч үүсгэх
        const newUser = {
            username: username.trim(),
            password: password.trim(),
            name: name.trim()
        };

        setLoading(true);

        try {
            console.log("JSON Server рүү хэрэглэгч илгээж байна...");
            const createdUser = await onAddUser(newUser);


            setUser(createdUser);
        } catch (err) {

            setError("Бүртгэлд алдаа гарлаа. Дахин оролдоно уу.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <form
            onSubmit={handleRegister}
            className="flex flex-col gap-5 bg-white p-8 rounded-xl shadow-2xl w-96 border border-gray-100"
        >
            <div className="text-center mb-2">
                <div className="text-4xl mb-3"></div>
                <h2 className="text-2xl font-bold text-gray-800">Бүртгүүлэх</h2>
            </div>

            {error && (
                <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm animate-pulse">
                     {error}
                </div>
            )}

            <div className="flex flex-col gap-2">
                <label className="text-sm font-semibold text-gray-700">Нэр</label>
                <input
                    type="text"
                    placeholder="Бүтэн нэр"
                    value={name}
                    onChange={(e) => {
                        setName(e.target.value);
                        setError("");
                    }}
                    className="border-2 border-gray-300 px-4 py-3 rounded-lg focus:outline-none focus:border-green-500 transition"
                    disabled={loading}
                />
            </div>

            <div className="flex flex-col gap-2">
                <label className="text-sm font-semibold text-gray-700">Username</label>
                <input
                    type="text"
                    placeholder="Хэрэглэгчийн нэр "
                    value={username}
                    onChange={(e) => {
                        setUsername(e.target.value);
                        setError("");
                    }}
                    className="border-2 border-gray-300 px-4 py-3 rounded-lg focus:outline-none focus:border-green-500 transition"
                    disabled={loading}
                />
            </div> <div className="flex flex-col gap-2">
                <label className="text-sm font-semibold text-gray-700">Password</label>
                <input
                    type="password"
                    placeholder="Нууц үг "
                    value={password}
                    onChange={(e) => {
                        setPassword(e.target.value);
                        setError("");
                    }}
                    className="border-2 border-gray-300 px-4 py-3 rounded-lg focus:outline-none focus:border-green-500 transition"
                    disabled={loading}
                />
            </div>

            <button
                type="submit"
                className="bg-green-600 text-white py-3 rounded-lg hover:bg-green-700 transition font-semibold shadow-md hover:shadow-lg mt-2 disabled:bg-gray-400 disabled:cursor-not-allowed flex items-center justify-center"
                disabled={loading}
            >
                {loading ? (
                    <>
                        <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                        Бүртгэж байна...
                    </>
                ) : (
                    "Бүртгүүлэх"
                )}
            </button>
        </form>
    );
}

export default Register;