import React, { useState, useEffect, useContext } from "react";
import {
    collection,
    getDocs,
    doc,
    deleteDoc,
    updateDoc,
} from "firebase/firestore";
import { db } from "../firebase";
import { useAuth } from "../context/AuthContext";

function ManageMembers() {
    const [users, setUsers] = useState([]);
    const [error, setError] = useState("");
    const [successMessage, setSuccessMessage] = useState("");
    const [selectedUserId, setSelectedUserId] = useState(null);
    const [selectedUserDepartment, setSelectedUserDepartment] = useState("");
    const [selectedUserRole, setSelectedUserRole] = useState("");
    const [showDepartmentModal, setShowDepartmentModal] = useState(false);
    const [showRoleModal, setShowRoleModal] = useState(false);

    const { user: authUser } = useAuth();

    useEffect(() => {
        const fetchUsers = async () => {
            try {
                const usersCollection = collection(db, "users");
                const userSnapshot = await getDocs(usersCollection);
                const userList = userSnapshot.docs.map((doc) => ({
                    id: doc.id,
                    ...doc.data(),
                }));
                setUsers(userList);
            } catch (err) {
                console.error("Error getting users:", err.message);
                setError("Failed to get users");
            }
        };

        fetchUsers();
    }, []);

    const handleDelete = async (userId) => {
        if (window.confirm("Are you sure you want to remove this user?")) {
            try {
                await deleteDoc(doc(db, "users", userId));
                setUsers(users.filter((user) => user.id !== userId));
                setSuccessMessage("User removed successfully!");
                setTimeout(() => setSuccessMessage(""), 3000); // Clear message after 3 seconds
            } catch (err) {
                console.error("Error deleting user:", err.message);
                setError("Failed to remove user");
                setTimeout(() => setError(""), 3000); // Clear message after 3 seconds
            }
        }
    };

    const handleUpdateUser = async (userId, updates) => {
        try {
            await updateDoc(doc(db, "users", userId), updates);
            setUsers((prev) =>
                prev.map((user) =>
                    user.id === userId ? { ...user, ...updates } : user
                )
            );
            setSuccessMessage("User updated successfully!");
            setTimeout(() => setSuccessMessage(""), 3000); // Clear message after 3 seconds
        } catch (err) {
            console.error("Error updating user:", err.message);
            setError("Failed to update user");
            setTimeout(() => setError(""), 3000); // Clear message after 3 seconds
        }
    };

    const openDepartmentModal = (userId, department) => {
        setSelectedUserId(userId);
        setSelectedUserDepartment(department);
        setShowDepartmentModal(true);
    };

    const closeDepartmentModal = () => {
        setSelectedUserId(null);
        setSelectedUserDepartment("");
        setShowDepartmentModal(false);
    };

    const openRoleModal = (userId, role) => {
        setSelectedUserId(userId);
        setSelectedUserRole(role);
        setShowRoleModal(true);
    };

    const closeRoleModal = () => {
        setSelectedUserId(null);
        setSelectedUserRole("");
        setShowRoleModal(false);
    };

    return (
        <div className="min-h-screen bg-slate-900 px-6 py-10">
            <div className="max-w-6xl mx-auto bg-slate-800 shadow-xl rounded-2xl p-8">
                <h1 className="text-3xl font-bold mb-6 text-white">
                    👥 Manage Members
                </h1>

                {error && (
                    <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
                        {error}
                    </div>
                )}
                {successMessage && (
                    <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded mb-4">
                        {successMessage}
                    </div>
                )}

                {users.length === 0 ? (
                    <p className="text-white">No users to display.</p>
                ) : (
                    <div className="overflow-x-auto">
                        <table className="w-full table-auto border-collapse">
                            <thead>
                                <tr className="bg-slate-700 text-left text-white">
                                    <th className="px-6 py-3 font-semibold">
                                        Name
                                    </th>
                                    <th className="px-6 py-3 font-semibold">
                                        Email
                                    </th>
                                    <th className="px-6 py-3 font-semibold">
                                        Role
                                    </th>
                                    <th className="px-6 py-3 font-semibold">
                                        Department
                                    </th>
                                    <th className="px-6 py-3 font-semibold">
                                        Status
                                    </th>
                                    <th className="px-6 py-3 font-semibold">
                                        Actions
                                    </th>
                                </tr>
                            </thead>
                            <tbody>
                                {users
                                    .filter((user) => user.id !== authUser.uid) // Admin cannot modify their own account
                                    .map((user, index) => (
                                        <tr
                                            key={user.id}
                                            className={`${
                                                index % 2 === 0
                                                    ? "bg-slate-800"
                                                    : "bg-slate-700"
                                            } hover:bg-slate-900 transition text-white`}
                                        >
                                            <td className="px-6 py-4">
                                                {user.firstName} {user.lastName}
                                            </td>
                                            <td className="px-6 py-4">
                                                {user.email}
                                            </td>
                                            <td className="px-6 py-4 capitalize">
                                                {user.role}
                                                <button
                                                    className="ml-2 text-blue-400 hover:text-blue-600"
                                                    onClick={() =>
                                                        openRoleModal(
                                                            user.id,
                                                            user.role
                                                        )
                                                    }
                                                >
                                                    (Edit)
                                                </button>
                                            </td>
                                            <td className="px-6 py-4 capitalize">
                                                {user.department}
                                                <button
                                                    className="ml-2 text-blue-400 hover:text-blue-600"
                                                    onClick={() =>
                                                        openDepartmentModal(
                                                            user.id,
                                                            user.department
                                                        )
                                                    }
                                                >
                                                    (Edit)
                                                </button>
                                            </td>
                                            <td className="px-6 py-4">
                                                {user.isApproved ? (
                                                    <span className="text-green-400">
                                                        Approved
                                                    </span>
                                                ) : (
                                                    <span className="text-yellow-400">
                                                        Pending Approval
                                                    </span>
                                                )}
                                            </td>
                                            <td className="px-6 py-4">
                                                <button
                                                    className="bg-orange-500 hover:bg-orange-600 text-white font-semibold px-4 py-2 mr-2 rounded-lg transition-all duration-200 shadow-sm"
                                                    onClick={() =>
                                                        handleDelete(user.id)
                                                    }
                                                >
                                                    🗑 Remove
                                                </button>
                                                {!user.isApproved && (
                                                    <button
                                                        className="bg-green-500 hover:bg-green-600 text-white font-semibold px-4 py-2 rounded-lg mr-2"
                                                        onClick={() =>
                                                            handleUpdateUser(
                                                                user.id,
                                                                {
                                                                    isApproved: true,
                                                                }
                                                            )
                                                        }
                                                    >
                                                        ✅ Approve
                                                    </button>
                                                )}
                                                {user.isApproved && (
                                                    <button
                                                        className="bg-red-500 hover:bg-red-600 text-white font-semibold px-4 py-2 rounded-lg"
                                                        onClick={() =>
                                                            handleUpdateUser(
                                                                user.id,
                                                                {
                                                                    isApproved: false,
                                                                }
                                                            )
                                                        }
                                                    >
                                                        ❌ Revoke Approval
                                                    </button>
                                                )}
                                            </td>
                                        </tr>
                                    ))}
                            </tbody>
                        </table>
                    </div>
                )}

                {/* Department Update Modal */}
                {showDepartmentModal && (
                    <div className="fixed top-0 left-0 w-full h-full bg-slate-900 bg-opacity-50 flex items-center justify-center z-50">
                        <div className="bg-white rounded-xl shadow-lg p-8">
                            <h2 className="text-2xl font-bold mb-4 text-gray-800">
                                Update Department
                            </h2>
                            <select
                                value={selectedUserDepartment}
                                onChange={(e) =>
                                    setSelectedUserDepartment(e.target.value)
                                }
                                className="w-full border rounded-lg px-3 py-2 text-gray-800 focus:ring focus:ring-blue-200 focus:outline-none mb-4"
                            >
                                <option value="Blood Donation">
                                    Blood Donation
                                </option>
                                <option value="Tree Plantation">
                                    Tree Plantation
                                </option>
                                <option value="Education">Education</option>
                            </select>
                            <div className="flex justify-end">
                                <button
                                    className="bg-gray-300 hover:bg-gray-400 text-gray-800 font-semibold py-2 px-4 rounded-lg mr-2"
                                    onClick={closeDepartmentModal}
                                >
                                    Cancel
                                </button>
                                <button
                                    className="bg-green-500 hover:bg-green-600 text-white font-semibold py-2 px-4 rounded-lg"
                                    onClick={async () => {
                                        await handleUpdateUser(selectedUserId, {
                                            department: selectedUserDepartment,
                                        });
                                        closeDepartmentModal();
                                    }}
                                >
                                    Update
                                </button>
                            </div>
                        </div>
                    </div>
                )}

                {/* Role Update Modal */}
                {showRoleModal && (
                    <div className="fixed top-0 left-0 w-full h-full bg-slate-900 bg-opacity-50 flex items-center justify-center z-50">
                        <div className="bg-white rounded-xl shadow-lg p-8">
                            <h2 className="text-2xl font-bold mb-4 text-gray-800">
                                Update Role
                            </h2>
                            <select
                                value={selectedUserRole}
                                onChange={(e) =>
                                    setSelectedUserRole(e.target.value)
                                }
                                className="w-full border rounded-lg px-3 py-2 text-gray-800 focus:ring focus:ring-blue-200 focus:outline-none mb-4"
                            >
                                <option value="member">Member</option>
                                <option value="coordinator">Coordinator</option>
                                <option value="admin">Admin</option>
                            </select>
                            <div className="flex justify-end">
                                <button
                                    className="bg-gray-300 hover:bg-gray-400 text-gray-800 font-semibold py-2 px-4 rounded-lg mr-2"
                                    onClick={closeRoleModal}
                                >
                                    Cancel
                                </button>
                                <button
                                    className="bg-green-500 hover:bg-green-600 text-white font-semibold py-2 px-4 rounded-lg"
                                    onClick={async () => {
                                        await handleUpdateUser(selectedUserId, {
                                            role: selectedUserRole,
                                        });
                                        closeRoleModal();
                                    }}
                                >
                                    Update
                                </button>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}

export default ManageMembers;
