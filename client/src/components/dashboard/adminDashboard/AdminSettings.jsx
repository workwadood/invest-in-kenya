import React, { useEffect, useState } from "react";
import { FaTrash } from "react-icons/fa";
import { Colors } from "../../../utils/Data";
import { toast } from "react-hot-toast";
import axios from "axios";
import { validatePassword } from "../../../utils/validation";

const AdminSettings = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [password, setPassword] = useState("");
  const [notifications, setNotifications] = useState(true);

  // Fetch users
  const fetchUsers = async () => {
    setLoading(true);
    try {
      const res = await axios.get("/api/users", { withCredentials: true });
      setUsers(Array.isArray(res.data.users) ? res.data.users : []);
    } catch (error) {
      toast.error("Failed to fetch users");
      setUsers([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  // Toggle role
  const toggleRole = async (user) => {
    const newRole = user.role === "User" ? "Admin" : "User";
    try {
      const res = await axios.patch(
        `/api/users/${user._id}/role`,
        { role: newRole },
        { withCredentials: true }
      );

      setUsers((prev) =>
        prev.map((u) => (u._id === user._id ? res.data : u))
      );
      toast.success("User role updated!");
    } catch (err) {
      toast.error("Failed to update role");
    }
  };

  // Delete user
  const deleteUser = async (id) => {
    if (!window.confirm("Are you sure you want to delete this user?")) return;

    try {
      await axios.delete(`/api/users/${id}`, { withCredentials: true });
      setUsers((prev) => prev.filter((u) => u._id !== id));
      toast.success("User deleted successfully!");
    } catch (err) {
      toast.error("Failed to delete user");
    }
  };

  // Admin change password
  const handleSave = async () => {
    const errorMsg = validatePassword(password);
    if (errorMsg) {
      toast.error(errorMsg);
      return;
    }
    try {
      await axios.post(
        "/api/auth/change/password",
        { currentPassword: password, newPassword: password },
        { withCredentials: true }
      );
      toast.success("Admin password updated!");
      setPassword("");
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to update password");
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4 sm:p-6 md:p-8">
      <h1 className="text-2xl font-extrabold text-gray-800 mb-8">
        ⚙️ Admin Settings
      </h1>

      {/* Users Table */}
      <div className="bg-white shadow-lg rounded-2xl border border-gray-100 mb-10">
        <div className="p-5 border-b border-gray-100">
          <h2 className="text-lg font-semibold text-gray-700">
            User Management
          </h2>
        </div>

        {loading ? (
          <p className="p-5">Loading users...</p>
        ) : (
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
                {Array.isArray(users) && users.length > 0 ? (
                  users.map((user, index) => (
                    <tr
                      key={user._id}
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
                        <button
                          onClick={() => toggleRole(user)}
                          className="min-w-[120px] px-3 py-2 rounded-lg text-white text-sm font-medium transition hover:scale-[1.03]"
                          style={{ backgroundColor: Colors.primary }}
                        >
                          {user.role === "User" ? "Make Admin" : "Make User"}
                        </button>

                        <button
                          onClick={() => deleteUser(user._id)}
                          className="min-w-[120px] px-3 py-2 rounded-lg text-white text-sm font-medium transition hover:scale-[1.03] flex items-center justify-center gap-1"
                          style={{ backgroundColor: Colors.red }}
                        >
                          <FaTrash size={12} /> Delete
                        </button>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td
                      colSpan={4}
                      className="px-4 py-3 text-center text-gray-500"
                    >
                      No users found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Admin Settings */}
      <div className="bg-white shadow-lg rounded-2xl border border-gray-100 p-5">
        <h2 className="text-lg font-semibold text-gray-700 mb-4">
          General Settings
        </h2>

        <div className="space-y-5">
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
