import React, { Component } from "react";
import NavBar from "./NavBar";
import MainContent from "./MainContent";

export default class APP extends Component {
  render() {
    return (
      <React.Fragment>
        <NavBar />
        <MainContent />
      </React.Fragment>
    );
  }
}
