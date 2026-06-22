import { Link } from "react-router-dom";

function Compare() {
  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="max-w-5xl mx-auto">

        <Link to="/">
          <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 mb-6">
            ⬅ Back To Colleges
          </button>
        </Link>

        <h1 className="text-4xl font-bold text-center mb-2">
          Compare Colleges
        </h1>

        <p className="text-center text-gray-600 mb-8">
          Compare fees, ratings, placements and location side-by-side.
        </p>

        <div className="bg-white rounded-xl shadow-lg overflow-hidden">
          <table className="w-full">
            <thead className="bg-blue-600 text-white">
              <tr>
                <th className="p-4">Feature</th>
                <th className="p-4">IIT Delhi</th>
                <th className="p-4">DTU</th>
              </tr>
            </thead>

            <tbody>
              <tr className="border-b">
                <td className="p-4 font-semibold">Fees</td>
                <td className="p-4">₹250000</td>
                <td className="p-4">₹220000</td>
              </tr>

              <tr className="border-b">
                <td className="p-4 font-semibold">Rating</td>
                <td className="p-4">⭐ 4.8</td>
                <td className="p-4">⭐ 4.4</td>
              </tr>

              <tr className="border-b">
                <td className="p-4 font-semibold">Placement</td>
                <td className="p-4">28 LPA</td>
                <td className="p-4">22 LPA</td>
              </tr>

              <tr>
                <td className="p-4 font-semibold">Location</td>
                <td className="p-4">Delhi</td>
                <td className="p-4">Delhi</td>
              </tr>
            </tbody>
          </table>
        </div>

      </div>
    </div>
  );
}

export default Compare;