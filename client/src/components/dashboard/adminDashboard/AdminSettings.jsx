import React, { useState } from "react";
import { FaUserShield, FaTrash } from "react-icons/fa";
import { HiOutlineCog6Tooth } from "react-icons/hi2";
import { Colors, initialUsers } from "../../../utils/Data";

const AdminSettings = () => {
  const [users, setUsers] = useState(initialUsers);
  const [notifications, setNotifications] = useState(true);
  const [password, setPassword] = useState("");

  const toggleRole = (id) => {
    setUsers((prev) =>
      prev.map((u) =>
        u.id === id ? { ...u, role: u.role === "User" ? "Admin" : "User" } : u
      )
    );
  };

  const deleteUser = (id) => {
    setUsers((prev) => prev.filter((u) => u.id !== id));
  };

  const handleSave = () => {
    alert("Changes saved successfully!");
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4 sm:p-6 md:p-8">
      {/* Header */}
      <h1 className="text-lg sm:text-2xl font-extrabold text-gray-800 mb-6 flex items-center gap-2 sm:gap-3 flex-wrap">
        <HiOutlineCog6Tooth
          size={24}
          className="text-indigo-600 animate-spin-slow"
        />
        <span>Admin Settings</span>
      </h1>

      {/* User Management Section */}
      <div className="bg-white shadow-lg rounded-2xl border border-gray-100 mb-10">
        <div className="p-4 sm:p-6 border-b border-gray-100">
          <h2 className="text-base sm:text-xl font-semibold text-gray-700">
            User Management
          </h2>
        </div>

        <div className="overflow-x-auto max-h-[400px] overflow-y-auto custom-scrollbar">
          <table className="w-full text-left text-xs sm:text-sm">
            <thead className="bg-gray-100 sticky top-0 z-10">
              <tr>
                <th className="px-4 py-3 font-medium text-gray-500 uppercase tracking-wide">
                  Name
                </th>
                <th className="px-4 py-3 font-medium text-gray-500 uppercase tracking-wide hidden sm:table-cell">
                  Email
                </th>
                <th className="px-4 py-3 text-center font-medium text-gray-500 uppercase tracking-wide">
                  Role
                </th>
                <th className="px-4 py-3 text-right font-medium text-gray-500 uppercase tracking-wide">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {users.map((user, index) => (
                <tr
                  key={user.id}
                  className={`transition duration-150 ${
                    index % 2 === 0 ? "bg-white" : "bg-gray-50"
                  } hover:bg-gray-100`}
                >
                  <td className="px-4 py-3 font-medium text-gray-900 whitespace-nowrap">
                    {user.name}
                    <p className="text-gray-500 text-xs sm:hidden mt-1">
                      {user.email}
                    </p>
                  </td>
                  <td className="px-4 py-3 text-gray-600 hidden sm:table-cell whitespace-nowrap">
                    {user.email}
                  </td>
                  <td className="px-4 py-3 text-center">
                    <span
                      className={`px-2 py-1 text-[11px] sm:text-xs rounded-full font-semibold ${
                        user.role === "Admin"
                          ? "bg-green-100 text-green-700"
                          : "bg-blue-100 text-blue-700"
                      }`}
                    >
                      {user.role}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-right">
                    <div className="flex flex-col sm:flex-row sm:justify-end gap-2">
                      {/* Make Admin/User Button */}
                      <button
                        onClick={() => toggleRole(user.id)}
                        className="min-w-[120px] px-3 py-2 sm:py-2.5 rounded-lg text-white text-[11px] sm:text-sm font-medium transition hover:scale-[1.03] flex items-center justify-center gap-1"
                        style={{
                          backgroundColor: Colors.primary,
                        }}
                      >
                        <FaUserShield size={12} />
                        {user.role === "User" ? "Make Admin" : "Make User"}
                      </button>

                      {/* Delete Button */}
                      <button
                        onClick={() => deleteUser(user.id)}
                        className="min-w-[120px] px-3 py-2 sm:py-2.5 rounded-lg text-white text-[11px] sm:text-sm font-medium transition hover:scale-[1.03] flex items-center justify-center gap-1"
                        style={{
                          backgroundColor: Colors.danger || "#EF4444",
                        }}
                      >
                        <FaTrash size={12} /> Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* General Settings */}
      <div className="bg-white shadow-lg rounded-2xl border border-gray-100 p-4 sm:p-6">
        <h2 className="text-base sm:text-xl font-semibold text-gray-700 mb-4">
          General Settings
        </h2>

        <div className="space-y-4">
          {/* Password Change */}
          <div>
            <label className="block text-sm font-medium text-gray-600 mb-2">
              Change Admin Password
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter new password"
              className="w-full px-4 py-2 border rounded-lg text-sm sm:text-base focus:ring focus:ring-indigo-300 outline-none"
            />
          </div>

          {/* Notifications */}
          <div className="flex items-center gap-3">
            <input
              type="checkbox"
              checked={notifications}
              onChange={() => setNotifications(!notifications)}
              className="w-4 h-4 text-indigo-600"
            />
            <span className="text-gray-700 text-sm sm:text-base">
              Enable system notifications
            </span>
          </div>

          {/* Save Button */}
          <button
            onClick={handleSave}
            className="w-full sm:w-auto px-6 py-2.5 rounded-lg text-white font-medium hover:scale-[1.03] transition"
            style={{ backgroundColor: Colors.primary }}
          >
            Save Changes
          </button>
        </div>
      </div>
    </div>
  );
};

export default AdminSettings;
