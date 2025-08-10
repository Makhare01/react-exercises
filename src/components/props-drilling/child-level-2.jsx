/* eslint-disable react-hooks/exhaustive-deps */
import { ChildLevel3 } from "./child-level-3";

export const ChildLevel2 = ({ userName, updateUserName }) => {
  return (
    <div className="child-level-2">
      <h4>👶👶 Child Level 2</h4>

      <ChildLevel3 userName={userName} updateUserName={updateUserName} />
    </div>
  );
};
