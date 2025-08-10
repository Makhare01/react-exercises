/* eslint-disable react-hooks/exhaustive-deps */
import { DeepestChild } from "./deepest-child";

export const ChildLevel3 = ({ userName, updateUserName }) => {
  return (
    <div className="child-level-3">
      <h5>👶👶👶 Child Level 3</h5>

      <DeepestChild userName={userName} updateUserName={updateUserName} />
    </div>
  );
};
