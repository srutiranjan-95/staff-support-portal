import axios from "axios";
const URL = import.meta.env.VITE_API_URL;
export const createComplaint = async (formData) => {
  try {
    const response = await axios.post(
      `${URL}/create-complain/`,
      formData,
      {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      }
    );

    return response.data;
  } catch (error) {
    throw error.response?.data || error;
  }
};


export const createStaffComplaint = async (formData) => {
  try {
    const response = await axios.post(
      `${URL}/staff-complaints/`,
      formData,
      {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      }
    );

    return response.data;
  } catch (error) {
    throw error.response?.data || error;
  }
};