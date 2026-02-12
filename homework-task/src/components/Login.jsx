import { useState } from "react";

function Login({ users, setUser }) {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const handleLogin = async (e) => {
        e.preventDefault();
        setError("");
        setLoading(true);

        if (!username.trim() || !password.trim()) {
            setError("Username болон Password бөглөнө үү!");
            setLoading(false);
            return;
        }

        if (!Array.isArray(users)) {
            setError("Дата алдаатай байна. Дахин ачаалаарай.");
            setLoading(false);
            return;
        }

        await new Promise(resolve => setTimeout(resolve, 500));

        const loggedInUser = users.find(
            (u) => u.username === username && u.password === password
        );

        console.log("Олдсон хэрэглэгч:", loggedInUser);

        if (loggedInUser) {
            setUser(loggedInUser);
        } else {
            setError("Username эсвэл Password буруу байна!");

        }

        setLoading(false);
    };

    return (
        <form
            onSubmit={handleLogin}
            className="flex flex-col gap-5 bg-white p-8 rounded-xl shadow-2xl w-96 border border-gray-100"
        >
            <div className="text-center mb-2">
                <div className="text-4xl mb-3"></div>
                <h2 className="text-2xl font-bold text-gray-800">Нэвтрэх</h2>
            </div>

            {error && (
                <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm animate-pulse">
                     {error}
                </div>
            )}

            <div className="flex flex-col gap-2">
                <label className="text-sm font-semibold text-gray-700">Username</label>
                <input
                    type="text"
                    placeholder="Хэрэглэгчийн нэр"
                    value={username}
                    onChange={(e) => {
                        setUsername(e.target.value);
                        setError("");
                    }}
                    className="border-2 border-gray-300 px-4 py-3 rounded-lg focus:outline-none focus:border-blue-500 transition"
                    disabled={loading}
                />
            </div>

            <div className="flex flex-col gap-2">
                <label className="text-sm font-semibold text-gray-700">Password</label>
                <input
                    type="password"
                    placeholder="Нууц үг"
                    value={password}
                    onChange={(e) => {
                        setPassword(e.target.value);
                        setError("");
                    }}
                    className="border-2 border-gray-300 px-4 py-3 rounded-lg focus:outline-none focus:border-blue-500 transition"
                    disabled={loading}
                />
            </div>

            <button
                type="submit"
                className="bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition font-semibold shadow-md hover:shadow-lg mt-2 disabled:bg-gray-400 disabled:cursor-not-allowed flex items-center justify-center"
                disabled={loading}
            >
                {loading ? (
                    <>
                        <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                        Нэвтэрч байна...
                    </>
                ) : (
                    "Нэвтрэх"
                )}
            </button>
        </form>
    );
}

export default Login;