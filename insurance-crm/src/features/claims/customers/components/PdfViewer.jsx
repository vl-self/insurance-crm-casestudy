import React from "react";
import { useSelector } from "react-redux";
import {
  PdfViewerComponent,
  Toolbar,
  Magnification,
  Navigation,
  LinkAnnotation,
  BookmarkView,
  ThumbnailView,
  Print,
  TextSelection,
  Annotation,
  TextSearch,
  FormFields,
  FormDesigner,
  PageOrganizer,
  Inject,
} from "@syncfusion/ej2-react-pdfviewer";

const PdfViewer = () => {
  const { user, roles, isAuthenticated } = useSelector((state) => state.auth);
  let isAdmin = false;

  if (roles?.length) {
    isAdmin = roles.filter((item) => item.toLowerCase() === "admin")?.length
      ? true
      : false;
  }

  return (
    <div>
      <PdfViewerComponent
        id="container"
        documentPath="https://cdn.syncfusion.com/content/pdf/pdf-succinctly.pdf"
        resourceUrl="https://cdn.syncfusion.com/ej2/dist/ej2-pdfviewer-lib"
        toolbarSettings={
          isAdmin
            ? {}
            : {
                toolbarItems: [
                  "OpenOption",
                  "DownloadOption",
                  "PrintOption",
                  "MagnificationTool",
                ],
              }
        }
      >
        <Inject
          services={[
            Toolbar,
            Magnification,
            Navigation,
            Annotation,
            LinkAnnotation,
            BookmarkView,
            ThumbnailView,
            Print,
            TextSelection,
            TextSearch,
            FormFields,
            FormDesigner,
            PageOrganizer,
          ]}
        />
      </PdfViewerComponent>
    </div>
  );
};

export default PdfViewer;
