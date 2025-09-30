import React, { useState } from "react";
import { NavLink } from "react-router-dom";
import { validateEmail, validateName, validatePassword } from "../utils/valid";
import { toast } from "react-toastify";
import { userRegister } from "../services/userService";
import { useNavigate } from "react-router-dom";

function RegisterPage() {
  const navigate = useNavigate();
  const sendRegister = (evt: React.FormEvent) => {
    evt.preventDefault();
    if (!validateName(name)) {
      toast.error(
        "Name is not valid - only letters and space - min 3 max 30 char - no number",
      );
    } else if (!validateEmail(email)) {
      toast.error("Email is not valid - must be a valid email address");
    } else if (!validatePassword(password)) {
      toast.error(
        "Password is not valid - 6 to 12 chars - at least one uppercase, one lowercase and one number",
      );
    } else {
      userRegister(name, email, password)
        .then((response) => {
          toast.success(response.data.message);
          navigate("/");
          console.log(response);
        })
        .catch((error) => {
          if (error.status === 422) {
            toast.error(error.data.errors.email[0]);
            console.log(error);
          } else {
            toast.error("Try again!");
          }
        });
    }
  };

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  return (
    <>
      <div className="row">
        <div className="col-sm-4"></div>
        <div className="col-sm-4">
          <h2>User Register</h2>
          <form onSubmit={sendRegister}>
            <div className="mb-3">
              <input
                onChange={(event) => setName(event.target.value)}
                required
                type="text"
                className="form-control"
                placeholder="Name"
              />
            </div>
            <div className="mb-3">
              <input
                onChange={(event) => setEmail(event.target.value)}
                required
                type="email"
                className="form-control"
                placeholder="E-Mail"
              />
            </div>
            <div className="mb-3">
              <input
                onChange={(event) => setPassword(event.target.value)}
                required
                type="password"
                className="form-control"
                placeholder="Password"
              />
            </div>
            <div className="mb-3">
              <button className="btn btn-success">Register</button>
              <NavLink className="btn btn-warning float-end" to="/">
                Login
              </NavLink>
            </div>
          </form>
        </div>
        <div className="col-sm-4"></div>
      </div>
    </>
  );
}

export default RegisterPage;
