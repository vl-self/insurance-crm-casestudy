import React, { useEffect, useState } from "react";
import { fetchUserFromClaimId } from "../services/claims";
import FileUpload from "./FileUpload";
import PdfViewer from "./PdfViewer";

const ClaimUserDetails = ({ claimId }) => {
  const [userData, setUserData] = useState();

  const fetchData = async () => {
    const resData = await fetchUserFromClaimId(claimId);
    setUserData(resData);
  };

  useEffect(() => {
    fetchData();
  }, [claimId]);

  return (
    <div className="overflow-x-auto bg-white shadow-md rounded-lg">
      <div class="rounded bg-gray-100 flex items-center justify-between p-6">
        <div>
          <h3 class="text-lg font-semibold text-gray-900">
            {userData?.firstName} {userData?.lastName}
          </h3>
          <span class="text-sm font-semibold text-gray-900">
            {userData?.phone}
          </span>
          <br />
          <span class="text-sm font-semibold text-gray-900">
            {userData?.email}
          </span>
        </div>
        <div>
          <h3 class="text-lg font-semibold text-gray-900">
            Claim Id: {claimId}
          </h3>
          <span class="text-sm font-semibold text-gray-900">
            Claim Status: Under Review
          </span>
        </div>
      </div>
      <div class="rounded p-6">
        <h3 class="text-lg font-semibold text-gray-900 mb-6">
          Documents Section
        </h3>
        <div className="p-6">
          <FileUpload />
        </div>
        <div className="p-6">
          <PdfViewer />
        </div>
      </div>
    </div>
  );
};

export default ClaimUserDetails;
