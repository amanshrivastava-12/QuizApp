import React from 'react';

const Layout = ({ children }) => {
  return (
    <div className="min-h-screen bg-gray-100 py-8 px-4">
      <div className="max-w-2xl mx-auto bg-white rounded-lg shadow-md p-6">
        <header className="text-center mb-8">
          <h1 className="text-3xl font-bold text-blue-600">Quiz App</h1>
        </header>
        <main>{children}</main>
      </div>
    </div>
  );
};

export default Layout;