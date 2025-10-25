import React from 'react';

// Sample committee members data
const committeeMembers = [
  {
    name: "John Doe",
    designation: "President",
    image: "https://randomuser.me/api/portraits/men/1.jpg",
  },
  {
    name: "Jane Smith",
    designation: "Secretary",
    image: "https://randomuser.me/api/portraits/women/2.jpg",
  },
  {
    name: "Ali Khan",
    designation: "Treasurer",
    image: "https://randomuser.me/api/portraits/men/3.jpg",
  },
  {
    name: "Sara Lee",
    designation: "Member",
    image: "https://randomuser.me/api/portraits/women/4.jpg",
  },
  // Add more members here
];

const Committee = () => {
  return (
    <section className="bg-gray-50 py-16 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <h1 className="text-4xl font-extrabold text-center text-red-700 mb-12">
          Our Committee Members
        </h1>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
          {committeeMembers.map((member, index) => (
            <div
              key={index}
              className="bg-white rounded-xl shadow-md p-6 flex flex-col items-center text-center hover:shadow-xl transition-shadow"
            >
              <img
                src={member.image}
                alt={member.name}
                className="w-32 h-32 rounded-full object-cover mb-4"
              />
              <h2 className="text-xl font-semibold text-gray-800">{member.name}</h2>
              <p className="text-gray-500">{member.designation}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Committee;
