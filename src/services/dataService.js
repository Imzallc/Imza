import api from "./api";

/**
 * Data Service
 * Handles all CRUD operations for properties, services, team, and inquiries
 */

// ============ PROPERTIES ============

export const propertyService = {
  getAll: async () => {
    const response = await api.get("/properties");
    return response.data.data;
  },

  getById: async (id) => {
    const response = await api.get(`/properties/${id}`);
    return response.data.data;
  },

  create: async (propertyData) => {
    const response = await api.post("/properties", propertyData);
    return response.data.data;
  },

  update: async (id, propertyData) => {
    const response = await api.put(`/properties/${id}`, propertyData);
    return response.data.data;
  },

  delete: async (id) => {
    const response = await api.delete(`/properties/${id}`);
    return response.data;
  },
};

// ============ SERVICES ============

export const serviceService = {
  getAll: async () => {
    const response = await api.get("/services");
    return response.data.data;
  },

  getById: async (id) => {
    const response = await api.get(`/services/${id}`);
    return response.data.data;
  },

  create: async (serviceData) => {
    const response = await api.post("/services", serviceData);
    return response.data.data;
  },

  update: async (id, serviceData) => {
    const response = await api.put(`/services/${id}`, serviceData);
    return response.data.data;
  },

  delete: async (id) => {
    const response = await api.delete(`/services/${id}`);
    return response.data;
  },
};

// ============ TEAM MEMBERS ============

export const teamService = {
  getAll: async () => {
    const response = await api.get("/team");
    return response.data.data;
  },

  getById: async (id) => {
    const response = await api.get(`/team/${id}`);
    return response.data.data;
  },

  create: async (teamData) => {
    const response = await api.post("/team", teamData);
    return response.data.data;
  },

  update: async (id, teamData) => {
    const response = await api.put(`/team/${id}`, teamData);
    return response.data.data;
  },

  delete: async (id) => {
    const response = await api.delete(`/team/${id}`);
    return response.data;
  },
};

// ============ INQUIRIES ============

export const inquiryService = {
  getAll: async () => {
    const response = await api.get("/inquiries");
    return response.data.data;
  },

  getById: async (id) => {
    const response = await api.get(`/inquiries/${id}`);
    return response.data.data;
  },

  create: async (inquiryData) => {
    const response = await api.post("/inquiries", inquiryData);
    return response.data.data;
  },

  updateStatus: async (id, status) => {
    const response = await api.patch(`/inquiries/${id}/status`, { status });
    return response.data.data;
  },

  delete: async (id) => {
    const response = await api.delete(`/inquiries/${id}`);
    return response.data;
  },
};

export const jobService = {
  getAll: async (isPublic = false) => {
    const response = await api.get(`/jobs${isPublic ? "?public=true" : ""}`);
    return response.data.data;
  },

  getById: async (id) => {
    const response = await api.get(`/jobs/${id}`);
    return response.data.data;
  },

  getApplications: async () => {
    const response = await api.get("/jobs/applications");
    return response.data;
  },

  create: async (jobData) => {
    const response = await api.post("/jobs", jobData);
    return response.data.data;
  },

  update: async (id, jobData) => {
    const response = await api.put(`/jobs/${id}`, jobData);
    return response.data.data;
  },

  delete: async (id) => {
    const response = await api.delete(`/jobs/${id}`);
    return response.data;
  },

  apply: async (applicationData) => {
    const response = await api.post("/jobs/apply", applicationData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });
    return response.data;
  },

  deleteApplication: async (id) => {
    const response = await api.delete(`/jobs/applications/${id}`);
    return response.data;
  },
};

export const galleryService = {
  getAll: async () => {
    const response = await api.get("/gallery");
    return response.data.data;
  },

  getById: async (id) => {
    const response = await api.get(`/gallery/${id}`);
    return response.data.data;
  },

  create: async (galleryData) => {
    const response = await api.post("/gallery", galleryData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });
    return response.data.data;
  },

  delete: async (id) => {
    const response = await api.delete(`/gallery/${id}`);
    return response.data;
  },
};

export default {
  property: propertyService,
  service: serviceService,
  team: teamService,
  inquiry: inquiryService,
  job: jobService,
  gallery: galleryService,
};
