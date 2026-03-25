import React, { Component } from "react";

export default class MainContent extends Component {
  state = {
    pageTitle: "Customers",
    customerCount: 5,

    customers: [
      {
        id: 1,
        name: "kaushal",
        phone: null,
        address: { city: "Manwath" },
      },
      { id: 2, name: "Supriya", phone: "789-123", address: { city: "Thane" } },
      {
        id: 3,
        name: "Ojas",
        phone: "123-143",
        address: { city: "chh. sambhaji nagar" },
      },
      { id: 4, name: "Paris", phone: "456-143", address: { city: "Latur" } },
      { id: 5, name: "Purva", phone: "789-143", address: { city: "Manwath" } },
    ],
  };

  render() {
    return (
      <div>
        <h4 className="board-bottom m-1 p-1">
          {this.state.pageTitle}
          <span className="badge bg-secondary m-2">
            {this.state.customerCount}
          </span>
          <button className="btn btn-info" onClick={this.onRefereshClick}>
            Referesh
          </button>
        </h4>
        <table className="table">
          <thead>
            <tr>
              <th>#</th>
              <th>ID</th>
              <th>Name</th>
              <th>City</th>
            </tr>
          </thead>
          <tbody>
            {this.state.customers.map((cust) => {
              return (
                <tr key={cust.id}>
                  <td>{cust.id}</td>
                  <td>{cust.name}</td>
                  <td>
                    {cust.phone ? (
                      cust.phone
                    ) : (
                      <div className="bg-warning p-2 text-center">No Phone</div>
                    )}
                  </td>
                  <td>{cust.address.city}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    );
  }

  // Executes when the user click on Referesh button
  onRefereshClick = () => {
    this.setState({
      customerCount: 7,
    });
  };
}
