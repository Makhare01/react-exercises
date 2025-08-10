/* eslint-disable react-hooks/exhaustive-deps */
import { ChildLevel2 } from "./child-level-2";

export const ChildLevel1 = ({ userName, updateUserName }) => {
  return (
    <div className="child-level-1">
      <h3>👶 Child Level 1</h3>

      <ChildLevel2 userName={userName} updateUserName={updateUserName} />
    </div>
  );
};
