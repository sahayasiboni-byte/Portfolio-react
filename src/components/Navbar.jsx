import React from "react";
import resume from "../assets/SahayaSiboni_Resume.pdf"


const downloadCV = () => {
  const link = document.createElement("a");
  link.href = resume;
  link.download = "SahayaSiboni_Resume.pdf";
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};

function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg bg-white shadow-sm sticky-top">
      <div className="container">

        <a className="navbar-brand fw-bold" href="#">
          SAHAYA SIBONI
        </a>

        <button
          className="navbar-toggler"
          data-bs-toggle="collapse"
          data-bs-target="#menu"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="menu">

          <ul className="navbar-nav ms-auto">

            <li className="nav-item">
              <a className="nav-link" href="#home">Home</a>
            </li>

            <li className="nav-item">
              <a className="nav-link" href="#about">About</a>
            </li>

            <li className="nav-item">
              <a className="nav-link" href="#skills">Skills</a>
            </li>

            <li className="nav-item">
              <a className="nav-link" href="#projects">Projects</a>
            </li>

            <li className="nav-item">
              <button className="btn btn-primary me-3 px-4 py-2" onClick={downloadCV}>
                Download CV
                </button>
            </li>

          </ul>

        </div>
      </div>
    </nav>
  );
}

export default Navbar;