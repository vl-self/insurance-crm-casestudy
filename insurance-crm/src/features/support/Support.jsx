import React from "react";
import { useState } from "react";
import { getUserRole } from "../utils/userUtility";
import { useSelector } from "react-redux";
import { Checkbox } from "../../components/Checkbox";

const Support = () => {
  const { isAdmin } = useSelector((state) => state.auth);
  const [isChecked, setIsChecked] = useState(false);

  return (
    <div>
      <div class="h-full min-h-48 rounded-lg border-2 border-dashed border-gray-200 p-6 my-6">
        <label for="Headline">
          <span class="text-sm font-medium text-gray-700">
            {" "}
            Select/Browse Hospital from List to get Address
          </span>

          <select
            name="Headline"
            id="Headline"
            class="mt-0.5 w-full rounded border-gray-300 shadow-sm sm:text-sm"
          >
            <option value="">Please select</option>
            <option value="JM">John Mayer</option>
            <option value="SRV">Stevie Ray Vaughn</option>
            <option value="JH">Jimi Hendrix</option>
            <option value="BBK">B.B King</option>
            <option value="AK">Albert King</option>
            <option value="BG">Buddy Guy</option>
            <option value="EC">Eric Clapton</option>
          </select>
        </label>
        <span className="text-sm my-6">
          Hospital Address: Random Hospital Address
        </span>
      </div>
      <div class="h-full min-h-48 rounded-lg border-2 border-dashed border-gray-200 p-6">
        <span className="text-sm">Note: Only Admin Can Send mails</span>
        {isAdmin && (
          <div>
            <Checkbox
              id="terms"
              label="Send Mail to Hospital Support Team"
              checked={isChecked}
              onChange={(e) => setIsChecked(e.target.checked)}
            />
          </div>
        )}
        {!isAdmin && (
          <div>
            <div>
              {/* Disabled Unchecked */}
              <Checkbox
                id="disabled-unchecked"
                label="Send Mail to Hospital Support Team"
                checked={false}
                disabled={true}
                onChange={() => {}}
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Support;
