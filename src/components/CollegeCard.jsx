import { Link } from "react-router-dom";

function CollegeCard({ college }) {
  return (
    <div className="bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100 overflow-hidden">

      <img
        src={college.image}
        alt={college.name}
        className="w-full h-44 object-cover"
      />

      <div className="p-5">
        <h2 className="text-xl font-bold text-gray-800">
          {college.name}
        </h2>

        <div className="mt-3 space-y-1 text-gray-600">
          <p>📍 {college.location}</p>
          <p>💰 Fees: ₹{college.fees}</p>
          <p>⭐ Rating: {college.rating}</p>
          <p>📈 Placement: {college.placement}</p>
        </div>

        <div className="flex gap-2 mt-4">
          <Link to={`/college/${college.id}`}>
            <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700">
              Details
            </button>
          </Link>

          <Link to="/compare">
            <button className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700">
              Compare
            </button>
          </Link>
        </div>
      </div>

    </div>
  );
}

export default CollegeCard;