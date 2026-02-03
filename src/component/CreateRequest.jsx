import { useState } from "react";
import ActivityTable from "./ActivityTable";

function CreateRequest() {
    const currentUser = {
    name: "Akshay",
    role: "MAKER"
  };

  return (
    <div>
      <ActivityTable
        requestId="REQ-10021"
        currentUser={currentUser}
      />
    </div>
  );

}
export default CreateRequest;
