import React from "react";
import CustomersInfo from "../customers/components/CustomersInfo";
import CustomersList from "../customers/components/CustomersList";

const Customers = () => {
  return (
    <div>
      <CustomersInfo />
      <CustomersList />
    </div>
  );
};

export default Customers;
