import React from "react";

const CustomersInfo = () => {
  return (
    <div class="grid grid-cols-1 gap-4 lg:grid-cols-3 lg:gap-8 mb-6">
      <div class="rounded bg-gray-100  p-2 flex items-center justify-center">
        <span class="inline-flex size-10 items-center justify-center rounded-full bg-emerald-100 text-sm font-medium text-emerald-700">
          <span aria-hidden="true">Total</span>
          <span class="sr-only">Marcus Boyle</span>
        </span>
        <div className="mx-6">
          <span>Total Customers</span>
          <h3>5,433</h3>
        </div>
      </div>
      <div class="rounded bg-gray-100  p-2 flex items-center justify-center">
        <span class="inline-flex size-10 items-center justify-center rounded-full bg-emerald-100 text-sm font-medium text-emerald-700">
          <span aria-hidden="true">MEM</span>
          <span class="sr-only">Marcus Boyle</span>
        </span>
        <div className="mx-6">
          <span>Members</span>
          <h3>5,433</h3>
        </div>
      </div>
      <div class="rounded bg-gray-100  p-2 flex items-center justify-center">
        <span class="inline-flex size-10 items-center justify-center rounded-full bg-emerald-100 text-sm font-medium text-emerald-700">
          <span aria-hidden="true">AC</span>
          <span class="sr-only">Marcus Boyle</span>
        </span>
        <div className="mx-6">
          <span>Active Now</span>
          <h3>5,433</h3>
        </div>
      </div>
    </div>
  );
};

export default CustomersInfo;
