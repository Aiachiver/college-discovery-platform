import { useState } from "react";
import colleges from "../data/colleges";
import CollegeCard from "../components/CollegeCard";
import SearchBar from "../components/SearchBar";
import FilterPanel from "../components/FilterPanel";

function Colleges() {
  const [search, setSearch] = useState("");
  const [location, setLocation] = useState("");

  const filteredColleges = colleges.filter((college) => {
    const matchSearch = college.name
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchLocation =
      location === "" || college.location === location;

    return matchSearch && matchLocation;
  });

  return (
    <div className="min-h-screen bg-gray-100">
      <div className="w-full px-10 py-8">

        <h1 className="text-6xl font-extrabold text-center text-blue-700 mb-4">
          Find Your Dream College 
        </h1>

        <p className="text-center text-gray-600 mb-8">
          {filteredColleges.length} Colleges Found
        </p>

        <div className="flex flex-col md:flex-row justify-center gap-4 mb-8">
          <SearchBar
            search={search}
            setSearch={setSearch}
          />

          <FilterPanel
            location={location}
            setLocation={setLocation}
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredColleges.map((college) => (
            <CollegeCard
              key={college.id}
              college={college}
            />
          ))}
        </div>

      </div>
    </div>
  );
}

export default Colleges;