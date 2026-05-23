import React from "react";

export default function UserNotRegisteredError() {
  return (
    <div className="min-h-screen flex items-center justify-center p-6">
      <div className="max-w-md w-full rounded-2xl shadow-lg border p-6 text-center">
        <h1 className="text-2xl font-bold mb-3">User Not Registered</h1>
        <p className="text-gray-600">
          Your account is not registered for this application yet.
        </p>
      </div>
    </div>
  );
}
