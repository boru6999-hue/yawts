import React from "react";

function Welcome({ user, setUser }) {
    const handleLogout = () => {
        setUser(null);
    };

    return (
        <div className="bg-white p-10 rounded-xl shadow-2xl w-96 text-center border border-gray-100">
            <div className="text-sm text-gray-500 mb-6 bg-gray-50 p-3 rounded-lg">
                <div><span className="font-mono font-bold">{user.username}</span></div>
            </div>
            <button
                onClick={handleLogout}
                className="bg-red-500 text-white py-3 px-8 rounded-lg hover:bg-red-600 transition font-semibold shadow-md hover:shadow-lg w-full"
            >
                Гарах
            </button>
        </div>
    );
}

export default Welcome;