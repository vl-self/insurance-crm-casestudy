import reactLogo from "../assets/react.svg";

const Header = () => {
  return (
    <header class="bg-white">
      <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div class="flex h-16 items-center justify-between">
          <div class="flex-1 md:flex md:items-center md:gap-12">
            <img
              src={reactLogo}
              alt="React Logo"
              className="w-8 h-8 shrink-0"
            />
          </div>

          <div class="md:flex md:items-center md:gap-12">
            <nav aria-label="Global" class="hidden md:block">
              <ul class="flex items-center gap-6 text-sm">
                <li>
                  <a
                    class="text-gray-500 transition hover:text-gray-500/75"
                    href="#"
                  >
                    {" "}
                    About{" "}
                  </a>
                </li>

                <li>
                  <a
                    class="text-gray-500 transition hover:text-gray-500/75"
                    href="#"
                  >
                    {" "}
                    Careers{" "}
                  </a>
                </li>

                <li>
                  <a
                    class="text-gray-500 transition hover:text-gray-500/75"
                    href="#"
                  >
                    {" "}
                    History{" "}
                  </a>
                </li>

                <li>
                  <a
                    class="text-gray-500 transition hover:text-gray-500/75"
                    href="#"
                  >
                    {" "}
                    Services{" "}
                  </a>
                </li>

                <li>
                  <a
                    class="text-gray-500 transition hover:text-gray-500/75"
                    href="#"
                  >
                    {" "}
                    Projects{" "}
                  </a>
                </li>

                <li>
                  <a
                    class="text-gray-500 transition hover:text-gray-500/75"
                    href="#"
                  >
                    {" "}
                    Blog{" "}
                  </a>
                </li>
              </ul>
            </nav>

            <div class="flex items-center gap-4">
              <div class="sm:flex sm:gap-4">
                <a
                  class="rounded-md bg-teal-700 px-5 py-2.5 text-sm font-medium text-white shadow-sm"
                  href="#"
                >
                  Login
                </a>

                <div class="hidden sm:flex">
                  <a
                    class="rounded-md bg-gray-100 px-5 py-2.5 text-sm font-medium text-teal-700"
                    href="#"
                  >
                    Register
                  </a>
                </div>
              </div>

              <div class="block md:hidden">
                <button
                  type="button"
                  popovertarget="mobile-menu"
                  aria-expanded="false"
                  aria-controls="mobile-menu"
                  class="rounded-sm bg-gray-100 p-2 text-gray-600 transition hover:text-gray-600/75"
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
              </div>
            </div>
          </div>
        </div>
      </div>
      <nav
        id="mobile-menu"
        popover
        aria-label="Mobile"
        class="inset-x-0 top-16 bottom-auto m-0 h-auto w-full border-0 border-b border-gray-200 bg-white p-4 shadow-sm md:hidden"
      >
        <ul class="space-y-1">
          <li>
            <a
              class="block rounded-md px-3 py-2 text-sm text-gray-700 transition hover:bg-gray-100"
              href="#"
            >
              About
            </a>
          </li>

          <li>
            <a
              class="block rounded-md px-3 py-2 text-sm text-gray-700 transition hover:bg-gray-100"
              href="#"
            >
              Careers
            </a>
          </li>

          <li>
            <a
              class="block rounded-md px-3 py-2 text-sm text-gray-700 transition hover:bg-gray-100"
              href="#"
            >
              History
            </a>
          </li>

          <li>
            <a
              class="block rounded-md px-3 py-2 text-sm text-gray-700 transition hover:bg-gray-100"
              href="#"
            >
              Services
            </a>
          </li>

          <li>
            <a
              class="block rounded-md px-3 py-2 text-sm text-gray-700 transition hover:bg-gray-100"
              href="#"
            >
              Projects
            </a>
          </li>

          <li>
            <a
              class="block rounded-md px-3 py-2 text-sm text-gray-700 transition hover:bg-gray-100"
              href="#"
            >
              Blog
            </a>
          </li>
        </ul>
      </nav>
    </header>
  );
};

export default Header;
