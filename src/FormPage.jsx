import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

const FormPage = () => {
  const navigate = useNavigate();
  const [data, setData] = useState({ name: "", email: "", mobile: "" });

  const dataHandler = (e) => {
    setData({ ...data, [e.target.name]: e.target.value });
  };

  const formSubmit = (e) => {
    e.preventDefault();

    let existingData = JSON.parse(localStorage.getItem("formData")) || [];
    localStorage.setItem("formData", JSON.stringify([...existingData, data]));

    alert("Data stored successfully 👍");
    setData({ name: "", email: "", mobile: "" });
    navigate("/data");
  };

  return (
    <div
      className="min-vh-100 d-flex align-items-center justify-content-center"
      style={{
        background: "linear-gradient(135deg, #667eea, #764ba2)",
      }}
    >
      <div className="card p-4 shadow-lg rounded-4" style={{ width: "420px" }}>
        
        {/* Header */}
        <div className="text-center mb-4">
          <h3 className="fw-bold text-primary">User Registration</h3>
          <p className="text-muted">Fill in your details below</p>
        </div>

        <form onSubmit={formSubmit}>
          {/* Name */}
          <div className="mb-3">
            <div className="input-group">
              <span className="input-group-text">
                <i className="bi bi-person-fill"></i>
              </span>
              <input
                type="text"
                name="name"
                className="form-control"
                placeholder="Full Name"
                value={data.name}
                onChange={dataHandler}
                required
              />
            </div>
          </div>

          {/* Email */}
          <div className="mb-3">
            <div className="input-group">
              <span className="input-group-text">
                <i className="bi bi-envelope-fill"></i>
              </span>
              <input
                type="email"
                name="email"
                className="form-control"
                placeholder="Email Address"
                value={data.email}
                onChange={dataHandler}
                required
              />
            </div>
          </div>

          {/* Mobile */}
          <div className="mb-3">
            <div className="input-group">
              <span className="input-group-text">
                <i className="bi bi-telephone-fill"></i>
              </span>
              <input
                type="tel"
                name="mobile"
                className="form-control"
                placeholder="Mobile Number"
                value={data.mobile}
                pattern="[0-9]{10}"
                maxLength="10"
                onChange={dataHandler}
                required
              />
            </div>
          </div>

          {/* Submit */}
          <button className="btn btn-primary w-100 fw-semibold rounded-pill">
            Submit
          </button>
        </form>

        {/* Footer Links */}
        <div className="text-center mt-4">
          <Link to="/data" className="text-decoration-none fw-semibold">
            View Stored Data
          </Link>
          <br />
          <button
            className="btn btn-link mt-2"
            onClick={() => navigate("/")}
          >
            <i className="bi bi-house-fill me-1"></i> Home
          </button>
        </div>
      </div>
    </div>
  );
};

export default FormPage;
