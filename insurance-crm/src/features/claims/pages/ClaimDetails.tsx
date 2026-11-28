import React from "react";
import { useLocation, useParams } from "react-router";
import ClaimUserDetails from "../customers/components/ClaimUserDetails";

const ClaimDetails = () => {
  const { claimId } = useParams();
  const location = useLocation();

  // Always use optional chaining (?.) in case the user visits the URL directly
  const cliamData = location?.state?.cliamData;
  console.log(cliamData, claimId);

  return (
    <div>
      <ClaimUserDetails claimId={claimId} />
    </div>
  );
};

export default ClaimDetails;
