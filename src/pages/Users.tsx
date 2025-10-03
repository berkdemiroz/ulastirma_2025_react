import { type ReactElement } from "react";
import { useTableUser } from "../components/useTableUser";

export default function Users(): ReactElement {
  const userTable = useTableUser("users");
  return <>{userTable}</>;
}
