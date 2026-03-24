import React, { createContext, useContext, useState, useEffect } from "react";
import {
  propertyService,
  serviceService,
  teamService,
  inquiryService,
  jobService,
  galleryService,
} from "../../services/dataService";

// Import existing static data as fallback
import Property1 from "../../assets/images/property1.png";
import Property2 from "../../assets/images/property2.png";
import Property3 from "../../assets/images/property3.png";
import Property4 from "../../assets/images/property4.png";
import Property5 from "../../assets/images/property5.png";
import Property6 from "../../assets/images/property6.png";

import Team1 from "../../assets/images/team1.png";
import Team2 from "../../assets/images/team2.png";
import Team3 from "../../assets/images/team3.png";
import Team4 from "../../assets/images/team4.png";
import Team5 from "../../assets/images/team5.png";

import { serviceData as initialServiceData } from "../../data/serviceData";

// Initial data from Home.jsx (fallback if API fails)
const initialProperties = [
  {
    id: "1",
    image: Property1,
    title: "Valo - Creek Harbour",
    types: ["Apartments", "Duplexes"],
    address: "Creek Harbour, Dubai",
    price: "Starting From 3.2M",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: "2",
    image: Property2,
    title: "Ghaf Woods",
    types: ["Apartments", "Duplexes"],
    address: "Creek Harbour, Dubai",
    price: "Starting From 4.5M",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: "3",
    image: Property3,
    title: "La Tilia",
    types: ["Apartments", "Villa"],
    address: "La Tilia, Villanova Dubai",
    price: "Starting From 3.2M",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: "4",
    image: Property4,
    title: "The Acres",
    types: ["Apartments", "Duplexes"],
    address: "Condominium complex, Dubai",
    price: "Starting From 3.2M",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: "5",
    image: Property5,
    title: "Avena The Valley",
    types: ["Apartments", "Duplexes"],
    address: "The valley, Dubai",
    price: "Starting From 4.5M",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: "6",
    image: Property6,
    title: "Dubai Hills",
    types: ["Apartments", "Duplexes"],
    address: "Ultimate Exclusive Waterfront Escape",
    price: "Starting From 3.6M",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
];

// Initial team data from OurTeam.jsx
const initialTeamMembers = [
  {
    id: "1",
    name: "Negina Abdul",
    role: "Real Estate Professional",
    email: "negina@imza.ae",
    image: Team1,
    action: false,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: "2",
    name: "Maryam Afrashteh",
    role: "Executive Partner",
    email: "maryam@imza.ae",
    image: Team2,
    action: false,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: "3",
    name: "Zarina Nasimova",
    role: "Head of Sales - Secondary Market",
    email: "zarina@imza.ae",
    image: Team3,
    action: true,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: "4",
    name: "Dilmurod Davlatov",
    role: "Real Estate Professional",
    email: "dilmurod@imza.ae",
    image: Team4,
    action: false,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: "5",
    name: "Nikita Asatapov",
    role: "Real Estate Professional",
    email: "nikita@imza.ae",
    image: Team5,
    action: false,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
];

// Format service data with timestamps
const initialServices = initialServiceData.map((service) => ({
  ...service,
  id: service.id.toString(),
  createdAt: new Date().toISOString(),
  updatedAt: new Date().toISOString(),
}));

const DataContext = createContext();

export const DataProvider = ({ children }) => {
  // State for all data types
  const [properties, setProperties] = useState([]);
  const [services, setServices] = useState([]);
  const [teamMembers, setTeamMembers] = useState([]);
  const [inquiries, setInquiries] = useState([]);
  const [jobs, setJobs] = useState([]);
  const [gallery, setGallery] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Initialize data from backend API
  useEffect(() => {
    const loadData = async () => {
      try {
        setLoading(true);
        setError(null);

        // Fetch all data in parallel
        const [
          propertiesData,
          servicesData,
          teamData,
          inquiriesData,
          jobsData,
          galleryData,
        ] = await Promise.all([
          propertyService.getAll().catch(() => initialProperties),
          serviceService.getAll().catch(() => initialServices),
          teamService.getAll().catch(() => initialTeamMembers),
          inquiryService.getAll().catch(() => []),
          jobService.getAll().catch(() => []),
          galleryService.getAll().catch(() => []),
        ]);

        setProperties(propertiesData);
        setServices(servicesData);
        setTeamMembers(teamData);
        setInquiries(inquiriesData);
        setJobs(jobsData);
        setGallery(galleryData);
      } catch (err) {
        console.error("Error loading data:", err);
        setError("Failed to load data from server");
        // Use fallback data
        setProperties(initialProperties);
        setServices(initialServices);
        setTeamMembers(initialTeamMembers);
        setInquiries([]);
        setJobs([]);
        setGallery([]);
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, []);

  // ============ PROPERTIES CRUD ============

  const addProperty = async (property) => {
    try {
      const newProperty = await propertyService.create(property);
      setProperties((prev) => [newProperty, ...prev]);
      return newProperty;
    } catch (err) {
      console.error("Error adding property:", err);
      throw err;
    }
  };

  const updateProperty = async (id, updates) => {
    try {
      const updatedProperty = await propertyService.update(id, updates);
      setProperties((prev) =>
        prev.map((property) =>
          property.id === id ? updatedProperty : property,
        ),
      );
      return updatedProperty;
    } catch (err) {
      console.error("Error updating property:", err);
      throw err;
    }
  };

  const deleteProperty = async (id) => {
    try {
      await propertyService.delete(id);
      setProperties((prev) => prev.filter((property) => property.id !== id));
    } catch (err) {
      console.error("Error deleting property:", err);
      throw err;
    }
  };

  const getPropertyById = (id) => {
    return properties.find(
      (property) => property.id.toString() === id.toString(),
    );
  };

  // ============ SERVICES CRUD ============

  const addService = async (service) => {
    try {
      const newService = await serviceService.create(service);
      setServices((prev) => [newService, ...prev]);
      return newService;
    } catch (err) {
      console.error("Error adding service:", err);
      throw err;
    }
  };

  const updateService = async (id, updates) => {
    try {
      const updatedService = await serviceService.update(id, updates);
      setServices((prev) =>
        prev.map((service) => (service.id === id ? updatedService : service)),
      );
      return updatedService;
    } catch (err) {
      console.error("Error updating service:", err);
      throw err;
    }
  };

  const deleteService = async (id) => {
    try {
      await serviceService.delete(id);
      setServices((prev) => prev.filter((service) => service.id !== id));
    } catch (err) {
      console.error("Error deleting service:", err);
      throw err;
    }
  };

  const getServiceById = (id) => {
    return services.find((service) => service.id.toString() === id.toString());
  };

  // ============ TEAM MEMBERS CRUD ============

  const addTeamMember = async (member) => {
    try {
      const newMember = await teamService.create(member);
      setTeamMembers((prev) => [newMember, ...prev]);
      return newMember;
    } catch (err) {
      console.error("Error adding team member:", err);
      throw err;
    }
  };

  const updateTeamMember = async (id, updates) => {
    try {
      const updatedMember = await teamService.update(id, updates);
      setTeamMembers((prev) =>
        prev.map((member) => (member.id === id ? updatedMember : member)),
      );
      return updatedMember;
    } catch (err) {
      console.error("Error updating team member:", err);
      throw err;
    }
  };

  const deleteTeamMember = async (id) => {
    try {
      await teamService.delete(id);
      setTeamMembers((prev) => prev.filter((member) => member.id !== id));
    } catch (err) {
      console.error("Error deleting team member:", err);
      throw err;
    }
  };

  const getTeamMemberById = (id) => {
    return teamMembers.find((member) => member.id.toString() === id.toString());
  };

  // ============ INQUIRIES CRUD ============

  const addInquiry = async (inquiry) => {
    try {
      const newInquiry = await inquiryService.create(inquiry);
      setInquiries((prev) => [newInquiry, ...prev]);
      return newInquiry;
    } catch (err) {
      console.error("Error adding inquiry:", err);
      throw err;
    }
  };

  const updateInquiryStatus = async (id, status) => {
    try {
      const updatedInquiry = await inquiryService.updateStatus(id, status);
      setInquiries((prev) =>
        prev.map((inquiry) => (inquiry.id === id ? updatedInquiry : inquiry)),
      );
      return updatedInquiry;
    } catch (err) {
      console.error("Error updating inquiry status:", err);
      throw err;
    }
  };

  const deleteInquiry = async (id) => {
    try {
      await inquiryService.delete(id);
      setInquiries((prev) => prev.filter((inquiry) => inquiry.id !== id));
    } catch (err) {
      console.error("Error deleting inquiry:", err);
      throw err;
    }
  };

  const getInquiryById = (id) => {
    return inquiries.find((inquiry) => inquiry.id.toString() === id.toString());
  };

  const getUnreadInquiriesCount = () => {
    return inquiries.filter((inquiry) => inquiry.status === "unread").length;
  };

  const refreshInquiries = async () => {
    try {
      const inquiriesData = await inquiryService.getAll();
      setInquiries(inquiriesData);
      return inquiriesData;
    } catch (err) {
      console.error("Error refreshing inquiries:", err);
      throw err;
    }
  };

  // ============ JOBS CRUD ============

  const addJob = async (job) => {
    try {
      const newJob = await jobService.create(job);
      setJobs((prev) => [newJob, ...prev]);
      return newJob;
    } catch (err) {
      console.error("Error adding job:", err);
      throw err;
    }
  };

  const updateJob = async (id, updates) => {
    try {
      const updatedJob = await jobService.update(id, updates);
      setJobs((prev) => prev.map((job) => (job.id === id ? updatedJob : job)));
      return updatedJob;
    } catch (err) {
      console.error("Error updating job:", err);
      throw err;
    }
  };

  const deleteJob = async (id) => {
    try {
      await jobService.delete(id);
      setJobs((prev) => prev.filter((job) => job.id !== id));
    } catch (err) {
      console.error("Error deleting job:", err);
      throw err;
    }
  };

  const getJobById = (id) => {
    return jobs.find((job) => job.id.toString() === id.toString());
  };

  const refreshJobs = async (isPublic = false) => {
    try {
      const jobsData = await jobService.getAll(isPublic);
      setJobs(jobsData);
      return jobsData;
    } catch (err) {
      console.error("Error refreshing jobs:", err);
    }
  };

  const applyForJob = async (applicationData) => {
    try {
      return await jobService.apply(applicationData);
    } catch (err) {
      console.error("Error applying for job:", err);
      throw err;
    }
  };

  const getJobApplications = async () => {
    try {
      // Don't set global loading state here to avoid blocking UI for other components
      const applications = await jobService.getApplications();
      return applications.data;
    } catch (err) {
      console.error("Error getting applications:", err);
      throw err;
    }
  };

  const deleteJobApplication = async (id) => {
    try {
      await jobService.deleteApplication(id);
      // We don't store applications in global state, so we just return
      return true;
    } catch (err) {
      console.error("Error deleting job application:", err);
      throw err;
    }
  };

  // Refresh functions
  const refreshProperties = async () => {
    try {
      const propertiesData = await propertyService.getAll();
      setProperties(propertiesData);
      return propertiesData;
    } catch (err) {
      console.error("Error refreshing properties:", err);
      // Don't throw to avoid breaking UI, just log error
    }
  };

  const refreshServices = async () => {
    try {
      const servicesData = await serviceService.getAll();
      setServices(servicesData);
      return servicesData;
    } catch (err) {
      console.error("Error refreshing services:", err);
    }
  };

  const refreshTeamMembers = async () => {
    try {
      const teamData = await teamService.getAll();
      setTeamMembers(teamData);
      return teamData;
    } catch (err) {
      console.error("Error refreshing team members:", err);
    }
  };

  // ============ GALLERY CRUD ============

  const addGalleryImage = async (imageData) => {
    try {
      const newImages = await galleryService.create(imageData);
      setGallery((prev) => {
        if (Array.isArray(newImages)) {
          return [...newImages, ...prev];
        }
        return [newImages, ...prev];
      });
      return newImages;
    } catch (err) {
      console.error("Error adding gallery image:", err);
      throw err;
    }
  };

  const deleteGalleryImage = async (id) => {
    try {
      await galleryService.delete(id);
      setGallery((prev) => prev.filter((img) => img.id !== id));
    } catch (err) {
      console.error("Error deleting gallery image:", err);
      throw err;
    }
  };

  const refreshGallery = async () => {
    try {
      const galleryData = await galleryService.getAll();
      setGallery(galleryData);
      return galleryData;
    } catch (err) {
      console.error("Error refreshing gallery:", err);
    }
  };

  const value = {
    // Properties
    properties,
    addProperty,
    updateProperty,
    deleteProperty,
    getPropertyById,
    refreshProperties,

    // Services
    services,
    addService,
    updateService,
    deleteService,
    getServiceById,
    refreshServices,

    // Team Members
    teamMembers,
    addTeamMember,
    updateTeamMember,
    deleteTeamMember,
    getTeamMemberById,
    refreshTeamMembers,

    // Inquiries
    inquiries,
    addInquiry,
    updateInquiryStatus,
    deleteInquiry,
    getInquiryById,
    getUnreadInquiriesCount,
    refreshInquiries,

    // Jobs
    jobs,
    addJob,
    updateJob,
    deleteJob,
    getJobById,
    refreshJobs,
    applyForJob,
    getJobApplications,
    deleteJobApplication,

    // Gallery
    gallery,
    addGalleryImage,
    deleteGalleryImage,
    refreshGallery,

    // Loading state
    loading,
  };

  return <DataContext.Provider value={value}>{children}</DataContext.Provider>;
};

// Custom hooks for easy access
export const useData = () => {
  const context = useContext(DataContext);
  if (!context) {
    throw new Error("useData must be used within a DataProvider");
  }
  return context;
};

export const useProperties = () => {
  const {
    properties,
    addProperty,
    updateProperty,
    deleteProperty,
    getPropertyById,
    refreshProperties,
    loading,
  } = useData();
  return {
    properties,
    addProperty,
    updateProperty,
    deleteProperty,
    getPropertyById,
    refreshProperties,
    loading,
  };
};

export const useServices = () => {
  const {
    services,
    addService,
    updateService,
    deleteService,
    getServiceById,
    refreshServices,
    loading,
  } = useData();
  return {
    services,
    addService,
    updateService,
    deleteService,
    getServiceById,
    refreshServices,
    loading,
  };
};

export const useTeam = () => {
  const {
    teamMembers,
    addTeamMember,
    updateTeamMember,
    deleteTeamMember,
    getTeamMemberById,
    refreshTeamMembers,
    loading,
  } = useData();
  return {
    teamMembers,
    addTeamMember,
    updateTeamMember,
    deleteTeamMember,
    getTeamMemberById,
    refreshTeamMembers,
    loading,
  };
};

export const useInquiries = () => {
  const {
    inquiries,
    addInquiry,
    updateInquiryStatus,
    deleteInquiry,
    getInquiryById,
    getUnreadInquiriesCount,
    refreshInquiries,
  } = useData();
  return {
    inquiries,
    addInquiry,
    updateInquiryStatus,
    deleteInquiry,
    getInquiryById,
    getUnreadInquiriesCount,
    refreshInquiries,
  };
};

export const useJobs = () => {
  const {
    jobs,
    addJob,
    updateJob,
    deleteJob,
    getJobById,
    refreshJobs,
    applyForJob,
    getJobApplications,
    deleteJobApplication,
    loading,
    error,
  } = useData();
  return {
    jobs,
    addJob,
    updateJob,
    deleteJob,
    getJobById,
    refreshJobs,
    applyForJob,
    getJobApplications,
    deleteJobApplication,
    loading,
  };
};

export const useGallery = () => {
  const {
    gallery,
    addGalleryImage,
    deleteGalleryImage,
    refreshGallery,
    loading,
  } = useData();
  return {
    gallery,
    addGalleryImage,
    deleteGalleryImage,
    refreshGallery,
    loading,
  };
};

export default DataContext;
