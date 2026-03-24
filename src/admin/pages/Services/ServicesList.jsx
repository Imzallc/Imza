import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useServices } from "../../context/DataContext";
import { useToast } from "../../context/ToastContext";
import { imagePath } from "../../../components/imagePath";

const ServicesList = () => {
  const { services, deleteService, refreshServices } = useServices();
  const navigate = useNavigate();
  const { addToast } = useToast();
  const [searchTerm, setSearchTerm] = useState("");
  const [deleteConfirm, setDeleteConfirm] = useState(null);

  useEffect(() => {
    refreshServices();
  }, [refreshServices]);

  // Filter services based on search
  const filteredServices = services.filter(
    (service) =>
      service.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      service.description.toLowerCase().includes(searchTerm.toLowerCase()),
  );

  const handleDelete = (id) => {
    deleteService(id);
    addToast("Service deleted successfully", "success");
    setDeleteConfirm(null);
  };

  return (
    <div className="space-y-4">
      {/* Page Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold! text-gray-900 inter-font mb-0">
            Services
          </h1>
          <p className="text-gray-600 mt-0">Manage your service offerings</p>
        </div>
        <Link
          to="/admin/services/add"
          className="bg-primary text-white px-6 py-3 rounded-none hover:bg-primary/90 transition-colors font-medium"
        >
          + Add Service
        </Link>
      </div>

      {/* Search Bar */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
        <input
          type="text"
          placeholder="Search services by title or description..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full px-4 py-2 border border-gray-300 rounded-none focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
        />
      </div>

      {/* Services Grid */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        {filteredServices.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">No services found</p>
            <Link
              to="/admin/services/add"
              className="text-primary hover:underline mt-2 inline-block"
            >
              Add your first service
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredServices.map((service) => (
              <div
                key={service.id}
                className="border border-gray-200 rounded-lg overflow-hidden hover:shadow-md transition-shadow"
              >
                <div className="h-48 w-full overflow-hidden relative">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="px-4 flex justify-end items-center pt-4 border-t border-gray-200 absolute top-0 left-0 right-0 gap-2">
                    <button
                      onClick={() =>
                        navigate(`/admin/services/edit/${service.id}`)
                      }
                      className="w-10 h-10 rounded-lg flex items-center justify-center [&>svg]:w-4 [&>svg]:h-auto 
                                        bg-primary text-white font-medium"
                    >
                      {imagePath.editIcon}
                    </button>
                    <button
                      onClick={() => setDeleteConfirm(service.id)}
                      className="w-10 h-10 rounded-lg flex items-center justify-center [&>svg]:w-3.5 [&>svg]:h-auto 
                                        bg-red-600 text-white font-medium"
                    >
                      {imagePath.deleteIcon}
                    </button>
                  </div>
                </div>
                <div className="p-4">
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">
                    {service.title}
                  </h3>
                  <p className="text-sm text-gray-600 mb-4 line-clamp-2">
                    {service.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Delete Confirmation Modal */}
      {deleteConfirm && (
        <div className="fixed inset-0 bg-black/50 bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 max-w-md w-full mx-4">
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              Delete Service
            </h3>
            <p className="text-gray-600 mb-6">
              Are you sure you want to delete this service? This action cannot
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

export default ServicesList;
