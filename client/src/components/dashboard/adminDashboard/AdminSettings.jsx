import React, { useState } from "react";
import { FaUserShield, FaTrash } from "react-icons/fa";
import { Colors, initialUsers } from "../../../utils/Data";
import { toast } from "react-hot-toast";
import { validatePassword } from "../../../utils/validation";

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
    toast.success("User role updated!");
  };

  const deleteUser = (id) => {
    if (window.confirm("Are you sure you want to delete this user?")) {
      setUsers((prev) => prev.filter((u) => u.id !== id));
      toast.success("User deleted successfully!");
    }
  };

  const handleSave = () => {
    const errorMsg = validatePassword(password);
    if (errorMsg) {
      toast.error(errorMsg);
      return;
    }
    toast.success("Settings saved successfully!");
    setPassword("");
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4 sm:p-6 md:p-8">
      {/* Header */}
      <h1 className="text-2xl font-extrabold text-gray-800 mb-8">
        ⚙️ Admin Settings
      </h1>

      {/* User Management */}
      <div className="bg-white shadow-lg rounded-2xl border border-gray-100 mb-10">
        <div className="p-5 border-b border-gray-100">
          <h2 className="text-lg font-semibold text-gray-700">
            User Management
          </h2>
        </div>

        <div className="overflow-x-auto max-h-[400px] overflow-y-auto custom-scrollbar">
          <table className="w-full text-left text-sm">
            <thead className="bg-gray-100 sticky top-0 z-10">
              <tr>
                <th className="px-4 py-3 font-medium text-gray-500 uppercase">
                  Name
                </th>
                <th className="px-4 py-3 font-medium text-gray-500 uppercase hidden sm:table-cell">
                  Email
                </th>
                <th className="px-4 py-3 text-center font-medium text-gray-500 uppercase">
                  Role
                </th>
                <th className="px-4 py-3 text-right font-medium text-gray-500 uppercase">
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
                    <p className="text-gray-500 text-xs sm:hidden">
                      {user.email}
                    </p>
                  </td>

                  <td className="px-4 py-3 text-gray-600 hidden sm:table-cell">
                    {user.email}
                  </td>

                  <td className="px-4 py-3 text-center">
                    <span
                      className={`px-2 py-1 text-xs rounded-full font-semibold ${
                        user.role === "Admin"
                          ? "bg-green-100 text-green-700"
                          : "bg-blue-100 text-blue-700"
                      }`}
                    >
                      {user.role}
                    </span>
                  </td>

                  <td className="px-4 py-3 text-right flex flex-col sm:flex-row gap-2 justify-end">
                    {/* Role Toggle */}
                    <button
                      onClick={() => toggleRole(user.id)}
                      className="min-w-[120px] px-3 py-2 rounded-lg text-white text-sm font-medium transition hover:scale-[1.03] flex items-center justify-center gap-1"
                      style={{
                        backgroundColor: Colors.primary,
                      }}
                    >
                      {user.role === "User" ? "Make Admin" : "Make User"}
                    </button>

                    {/* Delete */}
                    <button
                      onClick={() => deleteUser(user.id)}
                      className="min-w-[120px] px-3 py-2 rounded-lg text-white text-sm font-medium transition hover:scale-[1.03] flex items-center justify-center gap-1"
                      style={{
                        backgroundColor: Colors.red,
                      }}
                    >
                      <FaTrash size={12} /> Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* General Settings */}
      <div className="bg-white shadow-lg rounded-2xl border border-gray-100 p-5">
        <h2 className="text-lg font-semibold text-gray-700 mb-4">
          General Settings
        </h2>

        <div className="space-y-5">
          {/* Password */}
          <div>
            <label className="block text-sm font-medium text-gray-600 mb-2">
              Change Admin Password
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter new password"
              className="w-full px-4 py-2 border rounded-lg text-sm focus:ring focus:ring-indigo-300 outline-none"
            />
          </div>

          {/* Notifications */}
          <div className="flex items-center gap-3">
            <input
              type="checkbox"
              checked={notifications}
              onChange={() => setNotifications(!notifications)}
              className="w-4 h-4 accent-indigo-600"
            />
            <span className="text-gray-700 text-sm">
              Enable system notifications
            </span>
          </div>

          {/* Save */}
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
