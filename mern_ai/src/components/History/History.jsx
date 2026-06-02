import React from "react";
import styles from "./History.module.css";
import { Skeleton } from "@mui/material";
import withAuthHOC from "../../utils/HOC/withAuthHOC";
import { useState, useEffect, useContext } from "react";
import axios from "../../utils/axios";
import { AuthContext } from "../../utils/AuthContext";

const History = () => {
  const [data, setData] = useState([]);
  const [loader, setLoader] = useState(false);
  const { userInfo } = useContext(AuthContext);

  useEffect(() => {
    const fetchUserData = async () => {
      setLoader(true);
      try {
        const results = await axios.get(`/api/resume/get/${userInfo?._id}`);
        console.log(results.data.resumes);
        setData(results.data.resumes);
      } catch (err) {
        console.log(err);
        alert("Something went wrong while fetching user data");
      } finally {
        setLoader(false);
      }
    };
    fetchUserData();
  }, []);

  return (
    <div className={styles.history}>
      <div className={styles.historyCardBlock}>
        {loader && (
          <>
            <Skeleton
              variant="rectangular"
              height={200}
              width={200}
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
            <Skeleton
              variant="rectangular"
              height={200}
              width={266}
              sx={{ borderRadius: "20px" }}
            />
          </>
        )}

        {data.map((item, index) => {
          return (
            <div key={item._id} className={styles.historyCard}>
              <div className={styles.cardPercentage}>{item.score}%</div>
              <h2>{item.jobTitle}</h2>
              <p>Resume Name : {item.resume_name}</p>
              <p>{item.feedback}</p>
              <p>Dated : {item.createdAt.slice(0, 10)}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default withAuthHOC(History);
