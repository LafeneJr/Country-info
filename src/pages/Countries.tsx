import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

type Country = {
  cca3: string;
  name: { common: string };
  flags: { png: string };
  region: string;
};

export const Countries = () => {
  const [countries, setCountries] = useState<Country[]>([]);
  const [loading, setLoading] = useState(true);

  // search + filter states
  const [searchTerm, setSearchTerm] = useState("");
  const [region, setRegion] = useState("All");

  useEffect(() => {
    fetch("https://restcountries.com/v3.1/all?fields=cca3,name,flags,region")
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data)) {
          setCountries(data);
        } else {
          setCountries([]);
        }
        setLoading(false);
      })
      .catch(() => {
        setCountries([]);
        setLoading(false);
      });
  }, []);

  if (loading) return <p className="text-center">Loading countries...</p>;
  if (!countries.length) return <p className="text-center">No countries found.</p>;

  // Apply search + filter
  const filteredCountries = countries.filter((country) => {
    const matchesSearch = country.name.common
      .toLowerCase()
      .includes(searchTerm.toLowerCase());

    const matchesRegion =
      region === "All" || country.region === region;

    return matchesSearch && matchesRegion;
  });

  return (
    <div className="p-6">
      {/* Controls */}
      <div className="flex flex-col md:flex-row gap-4 mb-6 justify-between">
        <input
          type="text"
          placeholder="Search country..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="border rounded-lg px-4 py-2 w-full md:w-1/3 shadow-sm"
        />

        <select
          value={region}
          onChange={(e) => setRegion(e.target.value)}
          className="border rounded-lg px-4 py-2 w-full md:w-1/4 shadow-sm"
        >
          <option value="All">All Regions</option>
          <option value="Africa">Africa</option>
          <option value="Americas">Americas</option>
          <option value="Asia">Asia</option>
          <option value="Europe">Europe</option>
          <option value="Oceania">Oceania</option>
        </select>
      </div>

      {/* Countries grid */}
      <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {filteredCountries.map((country) => (
          <Link
            key={country.cca3}
            to={`/countryDetails/${country.cca3}`}
            className="bg-white rounded-xl shadow p-4 hover:shadow-lg transition"
          >
            <img
              src={country.flags.png}
              alt={country.name.common}
              className="w-full h-32 object-cover rounded"
            />
            <h2 className="mt-2 text-lg font-bold text-center">
              {country.name.common}
            </h2>
            <p className="text-center text-sm text-gray-500">{country.region}</p>
          </Link>
        ))}
      </div>

      {/* No results */}
      {filteredCountries.length === 0 && (
        <p className="text-center mt-6 text-gray-500">No countries match your search.</p>
      )}
    </div>
  );
};
