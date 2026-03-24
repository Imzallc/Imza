import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import { useData } from "../context/DataContext";

const Dashboard = () => {
  const {
    properties,
    services,
    teamMembers,
    getUnreadInquiriesCount,
    inquiries,
    refreshInquiries,
  } = useData();

  // Auto-refresh inquiries every 5 seconds
  useEffect(() => {
    const interval = setInterval(async () => {
      try {
        await refreshInquiries();
      } catch (error) {
        console.error("Error auto-refreshing inquiries:", error);
      }
    }, 5000); // Refresh every 5 seconds

    // Cleanup interval on component unmount
    return () => clearInterval(interval);
  }, [refreshInquiries]);

  const stats = [
    {
      title: "Total Properties",
      value: properties.length.toString(),
      icon: (
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M10 20V14H14V20H19V12H22L12 3L2 12H5V20H10Z"
            fill="currentColor"
          />
        </svg>
      ),
      color: "bg-blue-500",
      link: "/admin/properties",
    },
    {
      title: "Inquiries",
      value: getUnreadInquiriesCount().toString(),
      icon: (
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M20 2H4C2.9 2 2.01 2.9 2.01 4L2 22L6 18H20C21.1 18 22 17.1 22 16V4C22 2.9 21.1 2 20 2Z"
            fill="currentColor"
          />
        </svg>
      ),
      color: "bg-green-500",
      link: "/admin/inquiries",
    },
    {
      title: "Active Services",
      value: services.length.toString(),
      icon: (
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M12 2L2 7V17H4V9.18L12 13.82L22 9.18V7L12 2ZM12 11.82L6.18 9L12 6.18L17.82 9L12 11.82ZM4 19V21H20V19L12 15L4 19Z"
            fill="currentColor"
          ></path>
        </svg>
      ),
      color: "bg-purple-500",
      link: "/admin/services",
    },
    {
      title: "Team Members",
      value: teamMembers.length.toString(),
      icon: (
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M16 11C17.66 11 18.99 9.66 18.99 8C18.99 6.34 17.66 5 16 5C14.34 5 13 6.34 13 8C13 9.66 14.34 11 16 11ZM8 11C9.66 11 10.99 9.66 10.99 8C10.99 6.34 9.66 5 8 5C6.34 5 5 6.34 5 8C5 9.66 6.34 11 8 11ZM8 13C5.67 13 1 14.17 1 16.5V19H15V16.5C15 14.17 10.33 13 8 13ZM16 13C15.71 13 15.38 13.02 15.03 13.05C16.19 13.89 17 15.02 17 16.5V19H23V16.5C23 14.17 18.33 13 16 13Z"
            fill="currentColor"
          ></path>
        </svg>
      ),
      color: "bg-orange-500",
      link: "/admin/team",
    },
  ];

  return (
    <div className="space-y-4">
      {/* Page Header */}
      <div>
        <h1 className="text-2xl font-bold! text-gray-900 inter-font mb-0">
          Dashboard
        </h1>
        <p className="text-gray-600 mt-0">Welcome to Imza Admin Panel</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <Link
            key={index}
            to={stat.link}
            className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 font-medium">
                  {stat.title}
                </p>
                <p className="text-3xl font-bold text-gray-900 mt-2">
                  {stat.value}
                </p>
              </div>
              <div className={`${stat.color} p-3 rounded-lg text-white`}>
                {stat.icon}
              </div>
            </div>
          </Link>
        ))}
      </div>

      {/* Quick Actions */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">
          Quick Actions
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <Link
            to="/admin/properties"
            className="flex items-center gap-3 p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
          >
            <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center text-blue-600">
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M19 13H13V19H11V13H5V11H11V5H13V11H19V13Z"
                  fill="currentColor"
                />
              </svg>
            </div>
            <span className="font-medium text-gray-900">Add Property</span>
          </Link>

          <Link
            to="/admin/services"
            className="flex items-center gap-3 p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
          >
            <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center text-purple-600">
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M19 13H13V19H11V13H5V11H11V5H13V11H19V13Z"
                  fill="currentColor"
                />
              </svg>
            </div>
            <span className="font-medium text-gray-900">Add Service</span>
          </Link>

          <Link
            to="/admin/team"
            className="flex items-center gap-3 p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
          >
            <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center text-orange-600">
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M19 13H13V19H11V13H5V11H11V5H13V11H19V13Z"
                  fill="currentColor"
                />
              </svg>
            </div>
            <span className="font-medium text-gray-900">Add Team Member</span>
          </Link>

          <Link
            to="/admin/inquiries"
            className="flex items-center gap-3 p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
          >
            <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center text-green-600">
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M20 2H4C2.9 2 2.01 2.9 2.01 4L2 22L6 18H20C21.1 18 22 17.1 22 16V4C22 2.9 21.1 2 20 2Z"
                  fill="currentColor"
                />
              </svg>
            </div>
            <span className="font-medium text-gray-900">View Inquiries</span>
          </Link>
        </div>
      </div>

      {/* Recent Inquiries */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-semibold text-gray-900">
            Recent Inquiries
          </h2>
          <Link
            to="/admin/inquiries"
            className="text-primary hover:underline text-sm font-medium"
          >
            View All →
          </Link>
        </div>

        {inquiries.length === 0 ? (
          <div className="text-gray-600 text-center py-8">
            <p>No recent inquiries to display</p>
          </div>
        ) : (
          <div className="space-y-3">
            {inquiries.slice(0, 5).map((inquiry) => (
              <Link
                key={inquiry.id}
                to="/admin/inquiries"
                className={`block p-4 border rounded-lg hover:bg-gray-50 transition-colors ${
                  inquiry.status === "unread"
                    ? "bg-blue-50 border-blue-200"
                    : "border-gray-200"
                }`}
              >
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    {console.log(inquiry)}
                    <div className="flex items-center gap-2">
                      <p className="font-medium text-gray-900">
                        {inquiry.name}
                      </p>
                      {inquiry.status === "unread" && (
                        <span className="px-2 py-0.5 text-xs font-medium bg-blue-100 text-blue-800 rounded">
                          New
                        </span>
                      )}
                    </div>
                    <p className="text-sm text-gray-600 mt-0">
                      {inquiry.email}
                    </p>
                    <p className="text-xs text-gray-500 mt-0 line-clamp-2">
                      {inquiry.message}
                    </p>
                  </div>
                  <div className="text-xs text-gray-500 ml-4">
                    {new Date(inquiry.created_at).toLocaleDateString()}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
