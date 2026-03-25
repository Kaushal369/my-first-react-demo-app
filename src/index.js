import React from "react";
import ReactDOM from "react-dom/client";

import "jquery";
import "popper.js/dist/umd/popper";
import "bootstrap/dist/js/bootstrap";
import "bootstrap/dist/css/bootstrap.css";

import NavBar from "./NavBar";

import "./index.css";
import APP from "./App";
// const element = React.createElement(
//   "button",
//   { className: "btn btn-danger" },
//   "Hello World!!",
// );

ReactDOM.createRoot(document.getElementById("root")).render(<APP />);
