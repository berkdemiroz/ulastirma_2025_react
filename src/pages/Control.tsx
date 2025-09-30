import { JSX, type ReactElement } from "react";
import { Navigate } from "react-router";

export default function Control(props: { item: JSX.Element }) {
  const stringToken = localStorage.getItem("token");
  return stringToken ? props.item : <Navigate to={"/"} replace={true} />;
}
