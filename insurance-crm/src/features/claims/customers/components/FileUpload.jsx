import React from "react";
import { UploaderComponent } from "@syncfusion/ej2-react-inputs";

const FileUpload = () => {
  const path = {
    chunkSize: 102400,
    // set chunk size for enable the chunk upload
    removeUrl:
      "https://services.syncfusion.com/react/production/api/FileUploader/Remove",
    saveUrl:
      "https://services.syncfusion.com/react/production/api/FileUploader/Save",
  };
  return (
    <div className="chunkupload">
      <UploaderComponent asyncSettings={path} />
    </div>
  );
};

export default FileUpload;
