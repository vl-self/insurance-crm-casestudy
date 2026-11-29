## UI components

used https://hyperui.dev/components/application/ for tailwind Styled components

# TanStack Table

Used https://tanstack.com/table/v8/docs/installation for Table Rendering
TanStack Table Provides:

- Scalability with table Rows more than 20,000
- Give control over Styling, focusing on functional requirements
- Provides sorting, pagination, filter capabilities

Notes: Used (https://dummyjson.com/) for testing table data. it has around 210 row to test functionality as of now.

# TanSatck Query

- used https://tanstack.com/query/latest for server api call caching

# Syncfusion

- used @syncfusion/ej2-react-inputs for Fileuploads and Pdf Viewing capabilities
- used https://www.syncfusion.com/file-manager-sdk/upload for uploading files
- used https://help.syncfusion.com/document-processing/pdf/pdf-viewer/react/getting-started for pdfviewing capabilities
- Pdf Viewer provides : Annonations, Edit and View large pdf files

# Auth0

- used auth0 for authentication and to assigned Roles to loggedin user

# Redux

- used for client side state management

# Developer Notes

- used free trial versions of syncfusion, auth0 (kept secreats in App.jsx directly as these are trail versioned)
- Logn Details
  Admin Login credentials : admin@test.com, login:crmlogininfo
  Not a admin Login: user@test.com, login:crmlogininfo

# Project WalkThrough

- clone project to local from https://github.com/vl-self/insurance-crm-casestudy
- cd : insurance-crm-casestudy --> insurance-crm
- npm i
- npm run dev
- use login as on the below:
  Admin Login credentials : admin@test.com, login:crmlogininfo
  Not a admin Login: user@test.com, login:crmlogininfo
- Login As admin ( admin@test.com, login:crmlogininfo)
  -Can access Customers, Support and Settings Tab
  - Selecting one of the Customer row, we will navigate to CustomerDetails page
  - here once Pdf Loaded we can see pdf options like Edit, Link Annonations and other Toolbar Items on the loaded pdf as your Admin
  - Select Support tab
    - Here enable/diable checkebox for sending mails functionality is only for Admin role users

- Login As Normal User (user@test.com, login:crmlogininfo)
  -Can access Customers, Support and Settings Tab
  - Selecting one of the Customer row, we will navigate to CustomerDetails page
  - here once Pdf Loaded, pdf options are restricted. As a normal user you can not Add Annonations for the Pdf
  - Select Support tab
    - Here enable/diable checkebox is readonly and normal can not edit this checkbox
