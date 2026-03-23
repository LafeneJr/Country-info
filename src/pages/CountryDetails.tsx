import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";

type Country = {
  name: { common: string; official: string };
  flags: { png: string };
  region: string;
  subregion: string;
  capital?: string[];
  population: number;
  languages?: Record<string, string>;
};

export const CountryDetails = () => {
  const { code } = useParams();
  const [country, setCountry] = useState<Country | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!code) return;

    fetch(`https://restcountries.com/v3.1/alpha/${code}`)
      .then((res) => res.json())
      .then((data) => {
        if (data && data.length > 0) {
          setCountry(data[0]);
        } else {
          setCountry(null);
        }
        setLoading(false);
      })
      .catch(() => {
        setCountry(null);
        setLoading(false);
      });
  }, [code]);

  if (loading) return <p className="text-center">Loading details...</p>;
  if (!country) return <p className="text-center">Country not found!</p>;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
      className="max-w-2xl mx-auto bg-white p-6 rounded-xl shadow"
    >
      <img
        src={country.flags.png}
        alt={country.name.common}
        className="w-48 h-32 object-cover mx-auto rounded"
      />
      <h1 className="text-2xl font-bold text-center mt-4">
        {country.name.common}
      </h1>
      <p className="text-center text-gray-600">{country.name.official}</p>

      <div className="mt-6 space-y-2">
        <p><strong>Region:</strong> {country.region}</p>
        <p><strong>Subregion:</strong> {country.subregion}</p>
        <p><strong>Capital:</strong> {country.capital?.join(", ") || "N/A"}</p>
        <p><strong>Population:</strong> {country.population.toLocaleString()}</p>
        <p><strong>Languages:</strong> {country.languages ? Object.values(country.languages).join(", ") : "N/A"}</p>
      </div>

      <div className="mt-6 text-center">
        <Link
          to="/countries"
          className="inline-block px-4 py-2 bg-blue-600 text-white rounded-lg shadow hover:bg-blue-700"
        >
          ⬅ Back
        </Link>
      </div>
    </motion.div>
  );
};