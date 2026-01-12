import React, { Component } from "react";
import { Link } from "react-router-dom";

class Navbar extends Component {
  render() {
    return (
      <nav class="navbar navbar-expand-lg navbar-light bg-light">
        <div class="container-fluid">
          <Link class="navbar-brand" to="/">
            SIGMA
          </Link>
          <button
            class="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarSupportedContent"
          >
            <span class="navbar-toggler-icon"></span>
          </button>
          <div class="collapse navbar-collapse" id="navbarSupportedContent">
            <ul class="navbar-nav me-auto mb-2 mb-lg-0">
              <li class="nav-item">
                <Link class="nav-link active" to="/">
                  Home
                </Link>
              </li>
              <li class="nav-item">
                <Link class="nav-link" to="/about">
                  About
                </Link>
              </li>
              <li class="nav-item">
                <Link class="nav-link" to="/anim">
                  Anim
                </Link>
              </li>
              <li class="nav-item">
                <Link class="nav-link" to="/counter">
                  Counter
                </Link>
              </li>
              <li class="nav-item">
                <Link class="nav-link" to="/grades">
                  Grades
                </Link>
              </li>
              <li class="nav-item">
                <Link class="nav-link" to="/name">
                  Name
                </Link>
              </li>
              <li class="nav-item">
                <Link class="nav-link" to="/order">
                  Order
                </Link>
              </li>
              <li class="nav-item">
                <Link class="nav-link" to="/shop">
                  Shop
                </Link>
              </li>
              <li class="nav-item">
                <Link class="nav-link" to="/triangle">
                  Triangle
                </Link>
              </li>
              <li class="nav-item">
                <Link class="nav-link" to="/calendar">
                  Calendar
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </nav>
    );
  }
}

export default Navbar;
