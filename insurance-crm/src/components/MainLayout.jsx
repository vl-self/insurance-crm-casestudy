import React from "react";
import { Outlet, Link } from "react-router";
import { useState } from "react";
import reactLogo from "../assets/react.svg";
import LogoutButton from "./LogoutButton";

const navLinks = [
  {
    name: "Customers",
    link: "/customers",
    navId: 1,
  },
  {
    name: "Support",
    link: "/support",
    navId: 2,
  },
  {
    name: "Settings",
    link: "/settings",
    navId: 3,
  },
];

const MainLayout = () => {
  const [activeTabId, setActiveTabId] = useState(1);
  return (
    <div className="flex min-h-screen">
      <div
        id="app-sidebar"
        class="fixed inset-y-0 start-0 z-40 flex w-64 -translate-x-full flex-col justify-between overflow-y-auto border-e border-gray-200 bg-white transition-[transform,visibility] duration-300 group-data-[sidebar=open]:translate-x-0 max-lg:invisible max-lg:group-data-[sidebar=open]:visible lg:static lg:shrink-0 lg:translate-x-0 max-lg:rtl:translate-x-full max-lg:rtl:group-data-[sidebar=open]:translate-x-0"
      >
        <div class="p-4">
          <img src={reactLogo} alt="React Logo" className="w-8 h-8 shrink-0" />

          <nav aria-label="Main" class="mt-4">
            <ul class="space-y-1">
              {navLinks.map((item) => {
                return (
                  <li>
                    <Link
                      to={item.link}
                      className={`block rounded-lg  px-4 py-2 text-sm font-medium text-gray-900 ${activeTabId == item.navId ? "bg-gray-100" : ""}`}
                    >
                      {item.name}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>
        </div>

        <div class="sticky inset-x-0 bottom-0 border-t border-gray-200">
          <a
            href="#"
            class="flex items-center gap-2 bg-white p-4 transition-colors hover:bg-gray-50"
          >
            <img
              alt=""
              src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=160&h=160"
              class="size-10 rounded-full object-cover"
            />

            <p class="text-xs text-gray-900">
              <strong class="block font-medium">Priya Natarajan</strong>

              <span class="text-gray-600">priya@orbitly.com</span>
            </p>
          </a>
        </div>
      </div>

      <div class="flex flex-1 flex-col overflow-y-auto">
        <header class="flex items-center justify-between gap-4 border-b border-gray-200 bg-white px-6 py-4">
          <div class="flex items-center justify-between gap-4 w-full">
            <button
              type="button"
              id="sidebar-toggle"
              aria-expanded="false"
              aria-controls="app-sidebar"
              class="rounded-md p-2 text-gray-600 transition-colors hover:bg-gray-100 focus-visible:ring-2 focus-visible:ring-gray-900 focus-visible:ring-offset-2 lg:hidden"
            >
              <span class="sr-only">Toggle menu</span>

              <svg
                aria-hidden="true"
                xmlns="http://www.w3.org/2000/svg"
                class="size-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                stroke-width="2"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  d="M4 6h16M4 12h16M4 18h16"
                />
              </svg>
            </button>

            <h1 class="text-lg font-semibold text-gray-900">Insurance CRM</h1>
            <LogoutButton />
          </div>

          {/* <a
            href="#"
            class="rounded-md bg-gray-900 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-gray-800 focus-visible:ring-2 focus-visible:ring-gray-900 focus-visible:ring-offset-2"
          >
            New report
          </a> */}
        </header>

        <main class="flex-1 p-6">
          <div class="h-full min-h-48 rounded-lg">
            <Outlet />
          </div>
          {/* <div class="h-full min-h-48 rounded-lg border-2 border-dashed border-gray-200">
            <Outlet />
          </div> */}
        </main>
      </div>
    </div>
  );
};

export default MainLayout;
