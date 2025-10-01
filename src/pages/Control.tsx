import { JSX, useEffect, useState } from "react";
import { Navigate } from "react-router";
import Navbar from "../components/Navbar";
import { User } from "../models/IUser";
import { apiConfig } from "../services/apiConfig";
import { userProfile } from "../services/userService";

export default function Control(props: { item: JSX.Element }) {
  const stringToken = localStorage.getItem("token");
  apiConfig.defaults.headers.common["Authorization"] = "Bearer " + stringToken;

  const [user, setUser] = useState<User>();

  useEffect(() => {
    userProfile()
      .then((response) => {
        setUser(response.data.data);
        console.log(response);
      })
      .catch((error) => {
        localStorage.removeItem("token");
        window.location.href = "/";
      });
  }, []);
  return stringToken ? (
    <>
      <Navbar user={user} />
      {props.item}
    </>
  ) : (
    <Navigate to={"/"} replace={true} />
  );
}
