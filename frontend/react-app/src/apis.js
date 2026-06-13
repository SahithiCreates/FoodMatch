import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000/api"
});

export const signup = async (formData) => {
  try {
    const res = await API.post("/auth/signup", formData);
    return res.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};

export const login = async (formData) => {
  try {
    const res = await API.post("/auth/login", formData);
    return res.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};

export const createDonation = async (data) => {
  try {
    const token = localStorage.getItem("token");

    const res = await API.post("/donations", data, {
      headers: {
        Authorization: `Bearer ${token}`
      }
    });

    return res.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};

export const getDonations = async () => {
  try {
    const token = localStorage.getItem("token");
    const res = await API.get("/donations", {
      headers: {
        Authorization: `Bearer ${token}`
      }
    });

    return res.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};

export const getMyDonations = async () => {
  try {
    const token = localStorage.getItem("token");
    const res = await API.get("/donations/my-donations", {
      headers: {
        Authorization: `Bearer ${token}`
      }
    });
     console.log(res);
    return res.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};

export const claimDonation = async (id) => {
  try {
    const token = localStorage.getItem("token");

    const res = await API.patch(
      `/donations/claim/${id}`,
      {},
      {
        headers: {
          Authorization: `Bearer ${token}`
        }
      }
    );
    console.log(res);
    return res.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};

export const completeDonation = async (id) => {
  try {
    const token = localStorage.getItem("token");

    const res = await API.put(
      `/donations/complete/${id}`,
      {},
      {
        headers: {
          Authorization: `Bearer ${token}`
        }
      }
    );

    return res.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};

export const getMyClaims = async () => {
  try {
    const token = localStorage.getItem("token");

    const res = await API.get("/donations/my-claims", {
      headers: {
        Authorization: `Bearer ${token}`
      }
    });

    return res.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};

// apis.js
export const deleteDonation = async (id) => {
  const token = localStorage.getItem("token");

  const res = await API.delete(
    `/donations/${id}`,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

  return res.data;
};
