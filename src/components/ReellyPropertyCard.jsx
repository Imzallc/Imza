import React from "react";
import { Link } from "react-router-dom";

const ReellyPropertyCard = ({
  id,
  name,
  developer,
  coverImage,
  location,
  price,
  status,
  completion,
  units,
  type,
}) => {
  // Helper to format price
  const formatPrice = (value, currency) => {
    if (!value || value === 0) return "Price on Request";
    return new Intl.NumberFormat("en-AE", {
      style: "currency",
      currency: currency || "AED",
      maximumFractionDigits: 0,
    }).format(value);
  };

  // Helper to get status color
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

  const formatStatus = (statusText) => {
    return (
      statusText
        ?.split("_")
        .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
        .join(" ") || "Unknown"
    );
  };

  // Safe access to image
  const imageUrl =
    coverImage?.url ||
    coverImage || // fallback if coverImage is just a string
    "https://images.unsplash.com/photo-1600596542815-22b5c1275efb?auto=format&fit=crop&w=800&q=80";

  return (
    <div className="group relative bg-white rounded-3xl overflow-hidden border border-slate-100 hover:border-primary/40 transition-all duration-500 hover:shadow-2xl hover:shadow-primary/10 hover:-translate-y-2 flex flex-col h-full">
      {/* Image Container */}
      <div className="relative h-64 overflow-hidden">
        <div className="absolute inset-0 bg-linear-to-t from-black/60 via-transparent to-transparent z-10 opacity-60" />
        <img
          src={imageUrl}
          alt={name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />

        {/* Top Badges */}
        <div className="absolute top-4 left-4 z-20 flex gap-2">
          <span
            className={`px-3 py-1 rounded-full text-xs font-semibold backdrop-blur-md border ${getStatusColor(status)}`}
          >
            {formatStatus(status)}
          </span>
          {type && (
            <span className="px-3 py-1 rounded-full text-xs font-semibold bg-primary text-white border border-primary/30 backdrop-blur-md">
              {type}
            </span>
          )}
        </div>
      </div>

      {/* Content */}
      <div className="p-6 flex-1 flex flex-col relative z-20">
        {/* Developer & Location */}
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs font-medium text-slate-500 uppercase tracking-wider flex items-center gap-1.5">
            <svg
              className="w-3.5 h-3.5 text-primary"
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
            {developer || "Developer"}
          </span>
          <span className="text-xs font-medium text-slate-500 flex items-center gap-1.5 text-right">
            <svg
              className="w-3.5 h-3.5 text-rose-500 min-w-[14px]"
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
            <span className="truncate max-w-[120px]">{location}</span>
          </span>
        </div>

        {/* Title */}
        <h3 className="text-2xl font-bold text-slate-900 mb-4 group-hover:text-primary transition-colors line-clamp-1">
          {name}
        </h3>

        {/* Features Grid */}
        <div className="grid grid-cols-2 gap-4 mb-6 pt-4 border-t border-slate-100">
          <div className="flex flex-col">
            <span className="text-xs text-slate-500 mb-1">Completion</span>
            <span className="text-sm font-semibold text-slate-700 truncate">
              {completion || "TBA"}
            </span>
          </div>

          <div className="flex flex-col">
            <span className="text-xs text-slate-500 mb-1">Units</span>
            <span className="text-sm font-semibold text-slate-700">
              {units > 0 ? units : "Multiple"} Units
            </span>
          </div>
        </div>

        {/* Price & Action */}
        <div className="mt-auto flex items-end justify-between gap-4">
          <div className="flex flex-col">
            <span className="text-xs text-slate-500 mb-1">Starting Price</span>
            <span className="text-xl font-bold text-primary">
              {price.min > 0
                ? formatPrice(price.min, price.currency)
                : "Ask for Price"}
            </span>
          </div>

          <Link
            to={`/reelly-project/${id}`}
            className="p-3 rounded-full bg-primary/10 text-primary hover:bg-primary hover:text-white transition-all duration-300 group-hover:scale-110"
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
                d="M14 5l7 7m0 0l-7 7m7-7H3"
              />
            </svg>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ReellyPropertyCard;
