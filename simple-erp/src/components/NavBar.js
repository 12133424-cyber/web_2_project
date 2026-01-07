import { NavLink, useNavigate } from "react-router-dom";
import { getAuth, clearAuth } from "../auth";

function NavBar() {
  const navigate = useNavigate();
  const auth = getAuth();
  const role = auth?.user?.role;
  const fullName = auth?.user?.fullName;

  const logout = () => {
    clearAuth();
    navigate("/login");
  };

  return (
    <header className="navbar">
      <div className="navbar-brand">Simple ERP</div>

      <nav>
        <ul className="navbar-links">
          {/* Always visible (logged in users) */}
          {auth && (
            <>
              <li>
                <NavLink to="/products">Products</NavLink>
              </li>

              <li>
                <NavLink to="/customers">Customers</NavLink>
              </li>

              <li>
                <NavLink to="/suppliers">Suppliers</NavLink>
              </li>
            </>
          )}

          {/* Manager-only */}
          {auth && role === "manager" && (
            <>
              <li>
                <NavLink to="/orders">Orders</NavLink>
              </li>
              <li>
                <NavLink to="/purchase-orders">Purchase Orders</NavLink>
              </li>
            </>
          )}

          {/* Auth links */}
          {!auth && (
            <>
              <li>
                <NavLink to="/login">Login</NavLink>
              </li>
              <li>
                <NavLink to="/signup">Sign Up</NavLink>
              </li>
            </>
          )}

          {/* User info + logout */}
          {auth && (
            <li className="navbar-user">
              <span>
                {fullName} ({role})
              </span>
              <button onClick={logout} className="logout-btn">
                Logout
              </button>
            </li>
          )}
        </ul>
      </nav>
    </header>
  );
}

export default NavBar;
