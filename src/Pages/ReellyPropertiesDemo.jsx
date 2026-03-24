import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { fetchProjects } from "../api/reellyPropertiesApi";
import ReellyPropertyCard from "../components/ReellyPropertyCard";

import HeroImage from "../assets/images/ourprojects.png";

const ReellyPropertiesDemo = () => {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const loadProjects = async () => {
      try {
        const data = await fetchProjects();
        console.log("Reelly Projects data:", data);
        if (Array.isArray(data)) {
          setProjects(data);
        } else if (data.data && Array.isArray(data.data)) {
          setProjects(data.data);
        } else {
          setProjects(data.results || data.items || []);
        }
      } catch (err) {
        console.error(err);
        setError(err.message || "Failed to fetch projects");
      } finally {
        setLoading(false);
      }
    };
    loadProjects();
  }, []);

  return (
    <div className="min-h-screen">
      <section
        className="herosection h-[300px] lg:h-[660px] bg-cover bg-center relative flex items-end pb-10 md:pb-0 md:items-center justify-center"
        style={{ backgroundImage: `url(${HeroImage})` }}
      >
        <div className="absolute inset-0 bg-black/60"></div>
        <h1
          className="text-4xl lg:text-[60px] text-white font-medium z-10"
          data-aos="fade-up"
        >
          Our Projects
        </h1>
      </section>
      <div className="max-w-7xl mx-auto pt-32">
        {loading && (
          <div className="flex justify-center p-20">
            <div className="relative">
              <div className="w-16 h-16 rounded-full absolute border-4 border-solid border-slate-200"></div>
              <div className="w-16 h-16 rounded-full animate-spin absolute border-4 border-solid border-primary border-t-transparent"></div>
            </div>
          </div>
        )}

        {error && (
          <div className="bg-red-50 text-red-600 p-6 rounded-2xl border border-red-200 text-center max-w-2xl mx-auto">
            <h3 className="font-bold text-xl mb-2">Error: Connection Failed</h3>
            <p>{error}</p>
            <div className="text-sm mt-4 text-slate-600 bg-white p-4 rounded-xl text-left border border-slate-100">
              <p className="mb-1">
                <strong>Possible Cause:</strong> The API URL is set to{" "}
                <code>/api/v2</code> (relative) but proxy might be
                misconfigured.
              </p>
              <p>
                <strong>Solution:</strong> Ensure your{" "}
                <code>vite.config.js</code> has the proxy setup correctly for{" "}
                <code>/api</code> to point to{" "}
                <code>https://api-reelly.up.railway.app</code>.
              </p>
            </div>
          </div>
        )}

        {!loading && !error && (
          <>
            {projects.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 pb-20">
                {projects.map((item, index) => (
                  <Link
                    to={`/reelly-project/${item.id}`}
                    key={item.id || index}
                  >
                    <ReellyPropertyCard
                      id={item.id}
                      name={item.name || item.title}
                      developer={item.developer_name || item.developer}
                      coverImage={
                        item.cover_image || item.image || item.thumbnail
                      }
                      location={
                        item.location
                          ? `${item.location.district || "Unknown"}, ${item.location.region || "Dubai"}`
                          : item.address || "Dubai, UAE"
                      }
                      price={{
                        min: item.min_price || item.price,
                        max: item.max_price,
                        currency: item.currency || item.price_currency || "AED",
                      }}
                      status={item.construction_status || "Unknown"}
                      completion={item.completion_date}
                      units={item.units_count}
                      type={item.sale_status}
                    />
                  </Link>
                ))}
              </div>
            ) : (
              <div className="col-span-full flex flex-col items-center justify-center p-12 bg-white rounded-3xl border border-slate-100 shadow-sm">
                <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mb-4">
                  <svg
                    className="w-8 h-8 text-slate-400"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4"
                    />
                  </svg>
                </div>
                <h3 className="text-lg font-medium text-slate-800 mb-2">
                  No Projects Found
                </h3>
                <p className="text-slate-500 max-w-sm text-center mb-6">
                  The API returned a successful response, but the list of
                  projects is empty.
                </p>
                <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 w-full max-w-2xl overflow-auto text-left">
                  <p className="text-xs text-slate-500 mb-2">Debug Data:</p>
                  <pre className="text-xs text-slate-600 font-mono">
                    {JSON.stringify(projects, null, 2)}
                  </pre>
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default ReellyPropertiesDemo;
