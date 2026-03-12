function NestedButtons() {
  const handleOuterClick = () => {
    alert("Outer container clicked");
  };

  const handleInnerClick = (e) => {
    e.stopPropagation();
    alert("Inner button clicked");
  };

  return (
    <div
      onClick={handleOuterClick}
      style={{
        padding: "40px",
        border: "2px solid black",
        textAlign: "center",
        width: "300px",
        margin: "50px auto"
      }}
    >
      <h2>Outer Container</h2>
      <button onClick={handleInnerClick}>Inner Button</button>
    </div>
  );
}

export default NestedButtons;
