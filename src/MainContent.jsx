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
        photo: "https://picsum.photos/id/1010/60",
      },
      {
        id: 2,
        name: "Supriya",
        phone: "789-123",
        address: { city: "Thane" },
        photo: "https://picsum.photos/id/1011/60",
      },
      {
        id: 3,
        name: "Ojas",
        phone: "123-143",
        address: { city: "chh. sambhaji nagar" },
        photo: "https://picsum.photos/id/1012/60",
      },
      {
        id: 4,
        name: "Paris",
        phone: "456-143",
        address: { city: "Latur" },
        photo: "https://picsum.photos/id/1013/60",
      },
      {
        id: 5,
        name: "Purva",
        phone: "789-143",
        address: { city: "Manwath" },
        photo: "https://picsum.photos/id/1014/60",
      },
    ],
  };

  render() {
    return (
      <div>
        <h4 className="m-1 p-1">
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
              <th>Image</th>
              <th>Name</th>
              <th>City</th>
            </tr>
          </thead>
          <tbody>{this.getCustomerRow()}</tbody>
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

  getPhoneToRender = (phone) => {
    if (phone) return phone;
    else {
      return <div className="bg-warning p-2 text-center">No Phone</div>;
    }
  };

  getCustomerRow = () => {
    return this.state.customers.map((cust) => {
      return (
        <tr key={cust.id}>
          <td>{cust.id}</td>
          <td>
            <img src={cust.photo} alt="Customer" />
          </td>
          <td>{cust.name}</td>
          <td>{this.getPhoneToRender(cust.phone)}</td>
          <td>{cust.address.city}</td>
        </tr>
      );
    });
  };
}
