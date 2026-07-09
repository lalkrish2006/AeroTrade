import React, { useEffect } from "react";
import axios from "axios";

import Dashboard from "./Dashboard";
import TopBar from "./TopBar";

const Home = () => {
  useEffect(() => {
    const verifyUser = async () => {
      try {
        const { data } = await axios.post(
          "/", 
          {}, 
          { withCredentials: true }
        );
        if (!data.status) {
          window.location.href = "/login";
        }
      } catch (err) {
        window.location.href = "/login";
      }
    };
    verifyUser();
  }, []);

  return (
    <>
      <TopBar />
      <Dashboard />
    </>
  );
};

export default Home;
