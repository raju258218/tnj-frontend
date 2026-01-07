import requests from "./httpServices";

const BusinessServices = {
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
