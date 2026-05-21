"use client";

import Link from "next/link";
import { authClient } from "@/lib/auth-client";
import AuthGuard from "@/components/AuthGuard";
import Loader from "@/components/Loader";
import toast from "react-hot-toast";

function ProfileContent() {
  const { data: session, isPending } = authClient.useSession();

  if (isPending) return <Loader />;

  if (!session) return null;

  const { user } = session;

  const handleDeleteAccount = async () => {
    if (!confirm("Are you sure you want to delete your account? This action cannot be undone.")) return;
    const { error } = await authClient.deleteUser();
    if (error) {
      toast.error(error.message || "Failed to delete account");
    } else {
      toast.success("Account deleted");
    }
  };

  return (
    <div className="min-h-[80vh] bg-gray-50 py-12 px-4">
      <div className="max-w-2xl mx-auto">
        <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
          {/* Profile Header */}
          <div className="bg-gradient-to-r from-indigo-600 to-purple-600 px-8 py-12 text-center">
            <div className="relative inline-block">
              <img
                src={user.image || "https://ui-avatars.com/api/?name=" + encodeURIComponent(user.name || "User") + "&background=6366f1&color=fff&size=200"}
                alt={user.name || "User"}
                className="w-28 h-28 rounded-full object-cover border-4 border-white/50 mx-auto shadow-lg"
              />
            </div>
            <h1 className="text-2xl font-bold text-white mt-4">{user.name}</h1>
            <p className="text-indigo-200 text-sm">{user.email}</p>
          </div>

          {/* Profile Details */}
          <div className="p-8">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Account Information</h2>
            <div className="space-y-4">
              <div className="flex items-center justify-between py-3 border-b border-gray-100">
                <span className="text-sm text-gray-500">Name</span>
                <span className="text-sm font-medium text-gray-900">{user.name}</span>
              </div>
              <div className="flex items-center justify-between py-3 border-b border-gray-100">
                <span className="text-sm text-gray-500">Email</span>
                <span className="text-sm font-medium text-gray-900">{user.email}</span>
              </div>
              <div className="flex items-center justify-between py-3 border-b border-gray-100">
                <span className="text-sm text-gray-500">Account ID</span>
                <span className="text-sm font-mono text-gray-500">{user.id?.slice(0, 12)}...</span>
              </div>
              <div className="flex items-center justify-between py-3">
                <span className="text-sm text-gray-500">Member Since</span>
                <span className="text-sm font-medium text-gray-900">
                  {user.createdAt ? new Date(user.createdAt).toLocaleDateString() : "N/A"}
                </span>
              </div>
            </div>

            <div className="mt-8 space-y-3">
              <Link
                href="/my-profile/update"
                className="block w-full text-center bg-indigo-600 text-white py-2.5 rounded-lg font-medium hover:bg-indigo-700 transition-colors"
              >
                Update Profile
              </Link>
              <button
                onClick={handleDeleteAccount}
                className="block w-full text-center bg-red-50 text-red-600 py-2.5 rounded-lg font-medium hover:bg-red-100 transition-colors"
              >
                Delete Account
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function MyProfilePage() {
  return (
    <AuthGuard>
      <ProfileContent />
    </AuthGuard>
  );
}
