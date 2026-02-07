export default function Navbar() {
  const logout = () => {
    localStorage.removeItem("token");
    window.location = "/";
  };

  return (
    <nav className="navbar navbar-dark bg-dark px-3">
      <span className="navbar-brand">MERN Machine Test</span>
      <button className="btn btn-outline-light" onClick={logout}>
        Logout
      </button>
    </nav>
  );
}
