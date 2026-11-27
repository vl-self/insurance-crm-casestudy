import React from "react";

const Footer = () => {
  return (
    <footer class="bg-white">
      <div class="mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8">
        <div class=" border-t border-gray-100 pt-8">
          <div class="sm:flex sm:justify-between">
            <p class="text-xs text-gray-500">
              © 2022. Company Name. All rights reserved.
            </p>
            <ul class="mt-8 flex flex-wrap justify-start gap-4 text-xs sm:mt-0 lg:justify-end">
              <li>
                <a href="#" class="text-gray-500 transition hover:opacity-75">
                  Terms &amp; Conditions
                </a>
              </li>
              <li>
                <a href="#" class="text-gray-500 transition hover:opacity-75">
                  {" "}
                  Privacy Policy{" "}
                </a>
              </li>
              <li>
                <a href="#" class="text-gray-500 transition hover:opacity-75">
                  {" "}
                  Cookies{" "}
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
