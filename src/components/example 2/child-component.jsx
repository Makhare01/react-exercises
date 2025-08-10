export const ChildComponent = ({ isVisible, title, content }) => {
  if (!isVisible) return null;

  return (
    <div className="child-component">
      <h3>{title}</h3>
      <p>{content}</p>
    </div>
  );
};
