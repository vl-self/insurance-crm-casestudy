import React from "react";
import { useAuth0 } from "@auth0/auth0-react";

/*
Role	View	Edit	Delete	Assign
Claim Viewer	Yes	No	No	No
Claim Processor	Yes	Yes	No	No
Manager	Yes	Yes	Yes	Yes
Auditor	Yes	No	No	No
*/
const usersList = [
  {
    email: "view@crm.com",
    pwd: "login:crmlogininfo",
    role: "view",
  },
  {
    email: "process@crm.com",
    pwd: "login:crmlogininfo",
    role: "process",
  },
  {
    email: "manager@crm.com",
    pwd: "login:crmlogininfo",
    role: "manager",
  },
  {
    email: "auditor@crm.com",
    pwd: "login:crmlogininfo",
    role: "auditor",
  },
];

const Login = () => {
  const { loginWithRedirect, error, isLoading } = useAuth0();

  return (
    <div className="min-h-screen">
      <div class="min-h-screen">
        <nav class="flex items-center justify-between px-6 py-4 bg-white shadow-sm">
          <div class="text-xl font-bold text-indigo-600">Insurnace CRM</div>
          <button
            class="px-5 py-2 text-sm font-medium text-white bg-indigo-600 rounded-lg hover:bg-indigo-700 transition"
            onClick={() =>
              // loginWithRedirect({
              //   authorizationParams: {
              //     prompt: "login", // Forces the Auth0 login screen even if a browser session exists
              //   },
              // })
              loginWithRedirect()
            }
          >
            Log In
          </button>
        </nav>

        <main class="flex flex-col items-center justify-center min-h-[calc(100vh-72px)] px-4 text-center">
          <div class="max-w-2xl">
            <h1 class="text-4xl font-extrabold tracking-tight text-gray-900 sm:text-5xl">
              Welcome to Your Simple Home Screen
            </h1>
            <p class="mt-4 text-lg text-gray-600">
              This is a clean, responsive starting point built with Tailwind
              CSS. You can easily customize the colors, typography, and layout
              to fit your next project.
            </p>
            <div class="mt-8">
              <button
                onClick={() =>
                  loginWithRedirect({
                    authorizationParams: {
                      prompt: "login", // Forces the Auth0 login screen even if a browser session exists
                    },
                  })
                }
                class="px-6 py-3 text-base font-medium text-white bg-indigo-600 rounded-lg shadow hover:bg-indigo-700 transition"
              >
                Get Started
              </button>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default Login;
