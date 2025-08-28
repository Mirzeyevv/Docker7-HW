import { getUser, clearUser } from "../session";
import { Link, useNavigate } from "react-router-dom";

export default function Home() {
  const nav = useNavigate();
  const u = getUser();
  return (
    <div style={{ padding: 20 }}>
      <h3>Home</h3>
      {u ? (
        <>
          <p>
            Welcome, <b>{u.userName}</b>
          </p>
          <button
            onClick={() => {
              clearUser();
              nav(0);
            }}
          >
            Logout
          </button>
        </>
      ) : (
        <>
          <Link to="/signup">Sign Up</Link> · <Link to="/signin">Sign In</Link>
        </>
      )}
    </div>
  );
}
