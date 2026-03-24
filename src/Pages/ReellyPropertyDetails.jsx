import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
// import ReactMarkdown from "react-markdown"; // Not installed
import { fetchProjectById } from "../api/reellyPropertiesApi";

const ReellyPropertyDetails = () => {
  const { id } = useParams();
  const [project, setProject] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const getProject = async () => {
      try {
        const data = await fetchProjectById(id);
        console.log("Project Details:", data);
        setProject(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    getProject();
  }, [id]);

  if (loading)
    return (
      <div className="flex items-center justify-center min-h-screen bg-slate-950 text-white">
        <div className="relative">
          <div className="w-16 h-16 rounded-full absolute border-4 border-solid border-slate-800"></div>
          <div className="w-16 h-16 rounded-full animate-spin absolute border-4 border-solid border-indigo-500 border-t-transparent"></div>
        </div>
      </div>
    );

  if (error || !project)
    return (
      <div className="flex items-center justify-center min-h-screen bg-slate-950 text-rose-500">
        <div className="text-center p-8 bg-slate-900/50 rounded-2xl shadow-xl border border-rose-500/20 backdrop-blur-sm">
          <h2 className="text-2xl font-bold mb-2 text-rose-400">
            Unable to Load Project
          </h2>
          <p className="text-slate-400 mb-6 max-w-md">
            {error || "Project not found"}
          </p>
          <Link
            to="/reelly-demo"
            className="px-6 py-2.5 bg-rose-500 hover:bg-rose-600 rounded-lg text-white font-medium transition-all shadow-lg shadow-rose-500/20"
          >
            Back to Projects
          </Link>
        </div>
      </div>
    );

  // Formatting helpers
  const formatPrice = (value, currency) => {
    if (!value || value === 0) return "Price on Request";
    return new Intl.NumberFormat("en-AE", {
      style: "currency",
      currency: currency || "AED",
      maximumFractionDigits: 0,
    }).format(value);
  };

  const formatDate = (dateString, fallback) => {
    if (!dateString) return fallback || "TBA";
    return new Date(dateString).toLocaleDateString("en-US", {
      month: "long",
      year: "numeric",
    });
  };

  const getStatusColor = (statusText) => {
    switch (statusText?.toLowerCase()) {
      case "under_construction":
        return "bg-amber-500 text-white border-amber-500/30";
      case "completed":
        return "bg-emerald-500 text-white border-emerald-500/30";
      case "out_of_stock":
        return "bg-rose-500 text-white border-rose-500/30";
      default:
        return "bg-slate-700 text-white border-slate-600/50";
    }
  };

  // Safe specific fields with fallbacks
  const imageUrl =
    project.cover_image?.url ||
    project.cover_image ||
    project.image ||
    "https://images.unsplash.com/photo-1600596542815-22b5c1275efb?auto=format&fit=crop&w=800&q=80";
  const locationText =
    (project.location?.district ? `${project.location.district}, ` : "") +
    (project.location?.region || project.address || "Dubai");

  const priceMin = project.min_price || project.price;
  const priceCurrency = project.price_currency || project.currency || "AED";

  return (
    <div className="min-h-screen bg-gray-50 text-slate-800 font-sans selection:bg-primary/30 pb-20">
      {/* Hero Section */}
      <div className="relative h-[60vh] md:h-[70vh] w-full overflow-hidden">
        <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/20 to-transparent z-10" />
        <img
          src={imageUrl}
          alt={project.name || project.title}
          className="w-full h-full object-cover"
        />

        <div className="absolute bottom-0 left-0 right-0 p-6 md:p-12 z-20 max-w-7xl mx-auto w-full">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <div className="flex flex-wrap gap-3 mb-4 items-center">
                <Link
                  to="/reelly-demo"
                  className="flex items-center gap-2 px-4 py-1 bg-white/10 backdrop-blur-md rounded-full text-white hover:bg-primary transition-colors border border-white/20"
                >
                  <svg
                    className="w-5 h-5"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M10 19l-7-7m0 0l7-7m-7 7h18"
                    />
                  </svg>
                  <span>Back</span>
                </Link>

                <span
                  className={`px-4 py-1.5 capitalize rounded-full text-sm font-semibold backdrop-blur-md border ${getStatusColor(project.construction_status)}`}
                >
                  {project.construction_status?.replace(/_/g, " ") ||
                    "Unknown Status"}
                </span>
                {project.sale_status && (
                  <span className="px-4 py-1.5 capitalize rounded-full text-sm font-semibold bg-primary/90 text-white border border-primary/30 backdrop-blur-md shadow-sm">
                    {project.sale_status.replace(/_/g, " ")}
                  </span>
                )}
              </div>
              <h1 className="text-4xl md:text-6xl font-black text-white mb-2 drop-shadow-xl">
                {project.name || project.title}
              </h1>
              <div className="flex items-center gap-6 text-slate-200 text-lg font-medium">
                <span className="flex items-center gap-2">
                  <svg
                    className="w-5 h-5 text-primary"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"
                    />
                  </svg>
                  {project.developer || project.developer_name || "Developer"}
                </span>
                <span className="flex items-center gap-2">
                  <svg
                    className="w-5 h-5 text-rose-400"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                    />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                    />
                  </svg>
                  {locationText}
                </span>
              </div>
            </div>

            <div className="text-left md:text-right">
              <p className="text-sm text-slate-300 mb-1 font-medium uppercase tracking-wider">
                Starting From
              </p>
              <p className="text-4xl font-bold text-white tracking-tight drop-shadow-md">
                {formatPrice(priceMin, priceCurrency)}
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 md:px-8 py-12">
        {/* Key Details Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-16">
          <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
            <p className="text-slate-500 text-xs uppercase tracking-wider mb-2 font-semibold">
              Completion Date
            </p>
            <p className="text-xl font-bold text-slate-800">
              {project.completion_date ||
                formatDate(project.completion_datetime)}
            </p>
          </div>
          <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
            <p className="text-slate-500 text-xs uppercase tracking-wider mb-2 font-semibold">
              Total Units
            </p>
            <p className="text-xl font-bold text-slate-800">
              {project.units_count > 0 ? project.units_count : "TBA"}
            </p>
          </div>
          <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
            <p className="text-slate-500 text-xs uppercase tracking-wider mb-2 font-semibold">
              Building Count
            </p>
            <p className="text-xl font-bold text-slate-800">
              {project.building_count || "1"}
            </p>
          </div>
          <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
            <p className="text-slate-500 text-xs uppercase tracking-wider mb-2 font-semibold">
              Coordinates
            </p>
            {project.location?.latitude && project.location?.longitude ? (
              <a
                href={`https://www.google.com/maps/search/?api=1&query=${project.location.latitude},${project.location.longitude}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-lg font-bold text-primary hover:text-primary/80 flex items-center gap-1 transition-colors"
              >
                View Map
                <svg
                  className="w-4 h-4"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                  />
                </svg>
              </a>
            ) : (
              <span className="text-lg font-bold text-slate-400">
                Not Available
              </span>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Description / Overview */}
          <div className="lg:col-span-2 space-y-8">
            <div className="bg-white rounded-3xl p-8 border border-slate-100 shadow-sm">
              <h2 className="text-2xl font-bold text-slate-900 mb-6 border-l-4 border-primary pl-4">
                Project Overview
              </h2>
              <div className="prose prose-lg max-w-none text-slate-600 whitespace-pre-wrap">
                {project.overview ||
                  project.description ||
                  "No description available."}
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="bg-white rounded-3xl p-8 border border-slate-100 shadow-lg shadow-black/5 sticky top-24">
              <div className="flex flex-col items-center text-center">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-4 text-primary">
                  <svg
                    className="w-8 h-8"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                    />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-2">
                  Interested in {project.name || "this project"}?
                </h3>
                <p className="text-slate-500 mb-6 text-sm">
                  Get in touch with our team for more details, floor plans, and
                  availability.
                </p>
                <button className="w-full py-3 px-6 bg-primary hover:bg-primary/90 text-white font-semibold rounded-xl transition-all shadow-lg shadow-primary/20 hover:shadow-primary/40 transform hover:-translate-y-0.5 pointer-events-auto cursor-pointer">
                  Register Interest
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReellyPropertyDetails;
