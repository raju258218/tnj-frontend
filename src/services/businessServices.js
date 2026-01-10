import requests from "./httpServices";

const BusinessServices = {
  registerOwner: (data) => {
    return requests.post("/owner/register-owner", data);
  },
  login: (data) => {
    return requests.post("/owner/login", data);
  },
  getBusinesses: (category) => {
    if (category) {
      return requests.get(`/owner?category=${category}`);
    }
    return requests.get("/owner");
  },
  getBusinessById: (listingId) => {
    return requests.get(`/owner/${listingId}`);
  },
  createBusiness: (data) => {
    return requests.post("/owner/create", data);
  },
};


export default BusinessServices;
