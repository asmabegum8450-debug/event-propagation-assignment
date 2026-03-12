function NestedButtons() {
  const handleOuterClick = () => {
    alert("Outer container clicked");
    console.log("Outer container clicked");
  };

  const handleInnerClick = (e) => {
    e.stopPropagation();
    alert("Inner button clicked");
    console.log("Inner button clicked");
  };

  return (
    <div
      onClick={handleOuterClick}
      style={{
        padding: "40px",
        border: "2px solid black",
        textAlign: "center",
        width: "300px",
        margin: "50px auto",
        backgroundColor: "#f0f0f0",
        borderRadius: "10px",
        cursor: "pointer",
      }}
    >
      <h2>Outer Container</h2>
      <button
        onClick={handleInnerClick}
        style={{
          padding: "10px 20px",
          fontSize: "16px",
          cursor: "pointer",
        }}
      >
        Inner Button
      </button>
    </div>
  );
}

export default NestedButtons;
