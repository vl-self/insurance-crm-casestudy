import React from "react";

const Settings = () => {
  return (
    <div>
      <h1 className="text-lg text-center">Setting</h1>
      <div class="h-full min-h-48 rounded-lg border-2 border-dashed border-gray-200 p-6">
        Change Theme:
        <label
          for="AcceptConditions"
          class="relative block h-8 w-14 rounded-full bg-gray-300 transition-colors [-webkit-tap-highlight-color:transparent] has-checked:bg-green-500"
        >
          <input
            type="checkbox"
            id="AcceptConditions"
            aria-label="Accept conditions"
            class="peer sr-only"
          />

          <span class="absolute inset-y-0 start-0 m-1 size-6 rounded-full bg-white transition-[inset-inline-start] peer-checked:start-6"></span>
        </label>
      </div>
    </div>
  );
};

export default Settings;
