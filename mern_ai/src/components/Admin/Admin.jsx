import React from "react";
import styles from "./Admin.module.css";
import { Skeleton } from "@mui/material";
import withAuthHOC from "../../utils/HOC/withAuthHOC";
import { useState, useEffect } from "react";
import axios from "../../utils/axios";

const Admin = () => {
  const [data, setData] = useState([]);
  const [loader, setLoader] = useState(false);

  useEffect(() => {
    const fetchAllData = async () => {
      try {
        setLoader(true);
        const results = await axios.get("/api/resume/get/admin");
        setData(results.data.resumes);
      } catch (err) {
        console.log(err);
        alert("Something went wrong");
      } finally {
        setLoader(false);
      }
    };
    fetchAllData();
  }, []);

  return (
    <div className={styles.admin}>
      <div className={styles.adminBlock}>
        {loader && (
          <>
            <Skeleton
              variant="rectangular"
              height={200}
              width={266}
              sx={{ borderRadius: "20px" }}
            />
            <Skeleton
              variant="rectangular"
              height={200}
              width={266}
              sx={{ borderRadius: "20px" }}
            />
            <Skeleton
              variant="rectangular"
              height={200}
              width={266}
              sx={{ borderRadius: "20px" }}
            />
          </>
        )}
        {data.map((item) => {
          return (
            <div className={styles.adminCard}>
              <h2>{item?.user?.name}</h2>
              <p style={{ color: "blue" }}>{item?.user?.email}</p>
              <h3>Score : {item?.score}%</h3>
              <p>
                {item?.feedback}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default withAuthHOC(Admin);
