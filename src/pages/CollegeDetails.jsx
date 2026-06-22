import { Link, useParams } from "react-router-dom";
import colleges from "../data/colleges";

function CollegeDetails() {
  const { id } = useParams();

  const college = colleges.find(
    (c) => c.id === Number(id)
  );

  if (!college) {
    return <h2>College Not Found</h2>;
  }

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="max-w-4xl mx-auto">

        <Link to="/">
          <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 mb-6">
            ⬅ Back To Colleges
          </button>
        </Link>

        <div className="bg-white rounded-xl shadow-lg overflow-hidden">

          <img
            src={college.image}
            alt={college.name}
            className="w-full h-72 object-cover"
          />

          <div className="p-8">

            <h1 className="text-4xl font-bold mb-6">
              {college.name}
            </h1>

            <div className="grid md:grid-cols-2 gap-4 mb-8">
              <p>📍 Location: {college.location}</p>
              <p>💰 Fees: ₹{college.fees}</p>
              <p>⭐ Rating: {college.rating}</p>
              <p>📈 Placement: {college.placement}</p>
              <p>🏛️ Established: 1961</p>
              <p>🏆 NIRF Ranking: 2</p>
            </div>

            <h2 className="text-2xl font-semibold mb-4">
              Courses Offered
            </h2>

            <ul className="list-disc ml-6 mb-8">
              <li>B.Tech CSE</li>
              <li>B.Tech IT</li>
              <li>M.Tech</li>
              <li>MBA</li>
            </ul>

            <h2 className="text-2xl font-semibold mb-4">
              Student Review
            </h2>

            <div className="bg-gray-100 p-4 rounded-lg mb-8">
              ⭐⭐⭐⭐⭐ Excellent college with strong placements,
              academics and campus life.
            </div>

            <h2 className="text-2xl font-semibold mb-4">
              Questions & Answers
            </h2>

            <div className="bg-gray-100 p-4 rounded-lg mb-4">
              <p className="font-semibold">
                Q: What is the average package?
              </p>
              <p>
                A: Around {college.placement} for top branches.
              </p>
            </div>

            <div className="bg-gray-100 p-4 rounded-lg">
              <p className="font-semibold">
                Q: Is hostel available?
              </p>
              <p>
                A: Yes, hostel facilities are available for students.
              </p>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
}

export default CollegeDetails;