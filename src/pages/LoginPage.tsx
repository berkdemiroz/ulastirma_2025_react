import { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import Seo from "../components/Seo";
import { apiConfig } from "../services/apiConfig";
import { userLogin } from "../services/userService";
import { validateEmail, validatePassword } from "../utils/valid";

function LoginPage() {
  const navigate = useNavigate();
  const sendLogin = (event: React.FormEvent) => {
    event.preventDefault();
    if (!validateEmail(email)) {
      toast.error("Email is not valid");
    } else if (!validatePassword(password)) {
      toast.error("Password is not valid");
    } else {
      userLogin(email, password)
        .then((response) => {
          const data = response.data;
          localStorage.setItem("token", data.data.access_token);
          apiConfig.defaults.headers.common["Authorization"] =
            "Bearer " + data.data.access_token;
          navigate("/dashboard", { replace: true });
          toast.success(data.data.user.name + " is logged in!");
        })
        .catch((error) => {
          toast.error("Authentication has failed!");
        });
    }

    console.log(email, password);
  };

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  return (
    <>
      <Seo title="Login" description="Login Page Description" />
      <div className="row">
        <div className="col-sm-4"></div>
        <div className="col-sm-4">
          <h2>User Login</h2>
          <form onSubmit={sendLogin}>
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
              <button className="btn btn-success">Login </button>
              <NavLink className="btn btn-warning float-end" to="/register">
                Register
              </NavLink>
            </div>
          </form>
        </div>
        <div className="col-sm-4"></div>
      </div>
    </>
  );
}

export default LoginPage;
