import React from 'react'

const Dashboard = () => {
  return (
    <div className="p-6 max-w-6xl mx-auto">

      {/* Title */}
      <h2 className="text-2xl font-bold mb-6 text-center">
        Dashboard
      </h2>

      {/* Hero Section */}
      <div className="bg-white shadow rounded-lg p-6 flex flex-col md:flex-row items-center gap-6">

        {/* Left Text */}
        <div className="flex-1">
          <h3 className="text-xl font-semibold mb-2">
            Welcome to Dairy Management 🐄
          </h3>
          <p className="text-gray-600">
            Manage your milk records, customers, and daily collection easily.
          </p>
        </div>

        {/* Right Image */}
        <img
          src="https://images.unsplash.com/photo-1500595046743-cd271d694d30"
          alt="cow"
          className="w-full md:w-80 rounded-lg"
        />
      </div>

    </div>
  );
};

export default Dashboard;

