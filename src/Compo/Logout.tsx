// import Username from "./Username";

function LogoutForm() {
  const handleLogout = (e:any) => {
    e.preventDefault();
    alert("You have been logged out!");
  };


  return (
    <div style={{ textAlign: "center", marginTop: "50px"}}>
        <button type="submit" onSubmit={handleLogout}>Logout</button>
    </div>
  );
}
export default LogoutForm;