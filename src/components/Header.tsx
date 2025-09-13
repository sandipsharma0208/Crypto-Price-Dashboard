import React from "react";

export default function Header() {
  return (
    <header className="bg-white dark:bg-gray-800 shadow px-6 py-4 flex justify-between items-center">
      <h1 className="text-xl font-bold tracking-tight">Crypto Dashboard</h1>
      <span className="text-sm text-gray-500 dark:text-gray-400">
        {new Date().toLocaleString()}
      </span>
    </header>
  );
}
