import { useState } from "react";
import { NavLink } from "react-router-dom";

function LoginPage() {
  const sendLogin = (event: React.FormEvent) => {
    event.preventDefault();
    console.log(email, password);
  };

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  return (
    <>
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
