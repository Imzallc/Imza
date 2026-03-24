import React, { useState, useEffect } from "react";
import { useInquiries } from "../../context/DataContext";
import { useToast } from "../../context/ToastContext";
import { imagePath } from "../../../components/imagePath";

const ExpandableMessage = ({ message }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [isTruncated, setIsTruncated] = useState(false);
  const textRef = React.useRef(null);

  React.useEffect(() => {
    if (textRef.current) {
      // Small delay to ensure rendering is complete
      const checkOverflow = () => {
        const { scrollHeight, clientHeight } = textRef.current;
        setIsTruncated(scrollHeight > clientHeight);
      };

      checkOverflow();
      window.addEventListener("resize", checkOverflow);
      return () => window.removeEventListener("resize", checkOverflow);
    }
  }, [message]);

  return (
    <div className="max-w-[400px]">
      <div
        ref={textRef}
        className={`text-sm text-gray-900 whitespace-break-spaces ${
          !isExpanded ? "line-clamp-2" : ""
        }`}
      >
        {message}
      </div>
      {isTruncated && (
        <button
          onClick={(e) => {
            e.stopPropagation();
            setIsExpanded(!isExpanded);
          }}
          className="text-primary/80 hover:text-primary underline transition-colors text-xs font-bold! mt-1 focus:outline-none inter-font"
        >
          {isExpanded ? "Show Less" : "Show More"}
        </button>
      )}
    </div>
  );
};

const InquiriesList = () => {
  const { inquiries, updateInquiryStatus, deleteInquiry, refreshInquiries } =
    useInquiries();
  const { addToast } = useToast();
  const [filter, setFilter] = useState("all"); // all, unread, read
  const [deleteConfirm, setDeleteConfirm] = useState(null);
  const [selectedInquiry, setSelectedInquiry] = useState(null);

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

  // Filter inquiries based on status
  const filteredInquiries = inquiries.filter((inquiry) => {
    if (filter === "all") return true;
    return inquiry.status === filter;
  });

  const handleDelete = (id) => {
    deleteInquiry(id);
    addToast("Inquiry deleted successfully", "success");
    setDeleteConfirm(null);
    if (selectedInquiry?.id === id) {
      setSelectedInquiry(null);
    }
  };

  const toggleStatus = (id, currentStatus) => {
    const newStatus = currentStatus === "read" ? "unread" : "read";
    updateInquiryStatus(id, newStatus);
  };

  const formatDate = (dateString) => {
    console.log("dateString", dateString);
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  return (
    <div className="space-y-4">
      {/* Page Header */}
      <div>
        <h1 className="text-2xl font-bold! text-gray-900 inter-font mb-0">
          Inquiries
        </h1>
        <p className="text-gray-600 mt-0">Manage contact form submissions</p>
      </div>

      {/* Filter Tabs */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
        <div className="flex gap-2">
          <button
            onClick={() => setFilter("all")}
            className={`px-4 py-2 rounded-lg font-medium transition-colors ${
              filter === "all"
                ? "bg-primary text-white"
                : "bg-gray-100 text-gray-700 hover:bg-gray-200"
            }`}
          >
            All ({inquiries.length})
          </button>
          <button
            onClick={() => setFilter("unread")}
            className={`px-4 py-2 rounded-lg font-medium transition-colors ${
              filter === "unread"
                ? "bg-primary text-white"
                : "bg-gray-100 text-gray-700 hover:bg-gray-200"
            }`}
          >
            Unread ({inquiries.filter((i) => i.status === "unread").length})
          </button>
          <button
            onClick={() => setFilter("read")}
            className={`px-4 py-2 rounded-lg font-medium transition-colors ${
              filter === "read"
                ? "bg-primary text-white"
                : "bg-gray-100 text-gray-700 hover:bg-gray-200"
            }`}
          >
            Read ({inquiries.filter((i) => i.status === "read").length})
          </button>
        </div>
      </div>

      {/* Inquiries List */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
        {filteredInquiries.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">
              {filter === "all" ? "No inquiries yet" : `No ${filter} inquiries`}
            </p>
            <p className="text-gray-400 text-sm mt-2">
              Contact form submissions will appear here
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Name
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Contact
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Type
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Message
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Date
                  </th>
                  <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {filteredInquiries.map((inquiry) => (
                  <tr
                    key={inquiry.id}
                    className={`hover:bg-gray-50 cursor-pointer ${
                      inquiry.status === "unread" ? "bg-blue-50" : ""
                    }`}
                    onClick={() => setSelectedInquiry(inquiry)}
                  >
                    <td className="px-6 py-4">
                      <div className="text-sm font-medium text-gray-900">
                        {inquiry.name}
                        <span
                          className={`px-2 py-1 mx-2 text-xs font-medium rounded ${
                            inquiry.status === "unread"
                              ? "bg-blue-100 text-blue-800"
                              : "bg-gray-100 text-gray-800"
                          }`}
                        >
                          {inquiry.status}
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-sm text-gray-900">
                        {inquiry.email}
                      </div>
                      <div className="text-sm text-gray-500">
                        {inquiry.phone}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900">
                        {inquiry.user_type}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <ExpandableMessage message={inquiry.message} />
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-500">
                        {formatDate(inquiry.created_at)}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          toggleStatus(inquiry.id, inquiry.status);
                        }}
                        className="text-primary hover:text-primary/80 mr-4"
                      >
                        {inquiry.status === "read"
                          ? "Mark Unread"
                          : "Mark Read"}
                      </button>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          setDeleteConfirm(inquiry.id);
                        }}
                        className="text-red-600 hover:text-red-800"
                      >
                        {imagePath.deleteIcon}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Inquiry Detail Modal */}
      {selectedInquiry && (
        <div className="fixed inset-0 bg-black/50 bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 max-w-2xl w-full mx-4 max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-start mb-4">
              <h3 className="text-xl font-semibold text-gray-900">
                Inquiry Details
              </h3>
              <button
                onClick={() => setSelectedInquiry(null)}
                className="text-gray-400 hover:text-gray-600"
              >
                <svg
                  className="w-6 h-6"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <label className="text-sm font-medium text-gray-500">
                  Name
                </label>
                <p className="text-gray-900">{selectedInquiry.name}</p>
              </div>
              <div>
                <label className="text-sm font-medium text-gray-500">
                  Email
                </label>
                <p className="text-gray-900">{selectedInquiry.email}</p>
              </div>
              <div>
                <label className="text-sm font-medium text-gray-500">
                  Phone
                </label>
                <p className="text-gray-900">{selectedInquiry.phone}</p>
                {selectedInquiry.countryCode && (
                  <p className="text-sm text-gray-500">
                    Country Code: {selectedInquiry.countryCode}
                  </p>
                )}
              </div>
              <div>
                <label className="text-sm font-medium text-gray-500">
                  User Type
                </label>
                <p className="text-gray-900">{selectedInquiry.user_type}</p>
              </div>
              <div>
                <label className="text-sm font-medium text-gray-500">
                  Message
                </label>
                <p className="text-gray-900 whitespace-pre-wrap">
                  {selectedInquiry.message}
                </p>
              </div>
              <div>
                <label className="text-sm font-medium text-gray-500">
                  Received
                </label>
                <p className="text-gray-900">
                  {formatDate(selectedInquiry.created_at)}
                </p>
              </div>
            </div>

            <div className="flex justify-end gap-3 mt-6 pt-4 border-t border-gray-200">
              <button
                onClick={() => {
                  toggleStatus(selectedInquiry.id, selectedInquiry.status);
                  setSelectedInquiry({
                    ...selectedInquiry,
                    status:
                      selectedInquiry.status === "read" ? "unread" : "read",
                  });
                }}
                className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50"
              >
                {selectedInquiry.status === "read"
                  ? "Mark Unread"
                  : "Mark Read"}
              </button>
              <button
                onClick={() => setSelectedInquiry(null)}
                className="px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary/90"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {deleteConfirm && (
        <div className="fixed inset-0 bg-black/50 bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 max-w-md w-full mx-4">
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              Delete Inquiry
            </h3>
            <p className="text-gray-600 mb-6">
              Are you sure you want to delete this inquiry? This action cannot
              be undone.
            </p>
            <div className="flex justify-end gap-3">
              <button
                onClick={() => setDeleteConfirm(null)}
                className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50"
              >
                Cancel
              </button>
              <button
                onClick={() => handleDelete(deleteConfirm)}
                className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default InquiriesList;
