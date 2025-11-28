import { createContext, useEffect, useState } from "react";
import { toast } from 'react-toastify';
import axios from 'axios';

export const AppContext = createContext();

const AppContextProvider = (props) => {

  // Backend URL from .env
  const backendUrl = import.meta.env.VITE_BACKEND_URL;

  const currencySymbol = '$';

  const [doctors, setDoctors] = useState([]);
  const [token, setToken] = useState(localStorage.getItem('token') || "");
  const [userData, setUserData] = useState(null);

  // ---------------------------
  // Fetch all doctors
  // ---------------------------
  const getDoctorsData = async () => {
    try {
      const { data } = await axios.get(`${backendUrl}/api/doctor/list`);
      if (data.success) {
        setDoctors(data.doctors);
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      console.log(error);
      toast.error("Unable to fetch doctors.");
    }
  };

  // ---------------------------
  // Load logged-in user profile
  // ---------------------------
  const loadUserProfileData = async () => {
    if (!token) return;

    try {
      const { data } = await axios.get(
        `${backendUrl}/api/user/get-profile`,
        { headers: { token } }
      );

      if (data.success) {
        setUserData(data.userData);
      } else {
        toast.error(data.message);
      }

    } catch (error) {
      console.log(error);
      toast.error("Unable to load user profile.");
    }
  };

  // ---------------------------
  // Values passed to all pages
  // ---------------------------
  const value = {
    doctors,
    getDoctorsData,

    currencySymbol,

    token,
    setToken,

    backendUrl,

    userData,
    setUserData,
    loadUserProfileData,
  };

  // ---------------------------
  // Load doctors list on start
  // ---------------------------
  useEffect(() => {
    getDoctorsData();
  }, []);

  // ---------------------------
  // Load user profile on login
  // ---------------------------
  useEffect(() => {
    if (token) {
      loadUserProfileData();
    } else {
      setUserData(null);
    }
  }, [token]);

  return (
    <AppContext.Provider value={value}>
      {props.children}
    </AppContext.Provider>
  );
};

export default AppContextProvider;
