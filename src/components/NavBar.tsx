import { NavLink } from "react-router-dom";
import profile from "../assets/images/user.png";
import { useUser } from "../context/UserContext";

function Icon({ children }: { children: React.ReactNode }) {
  return <span className="bn-icon">{children}</span>;
}

const HomeIcon = ({ active }: { active: boolean }) => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
    <path
      d="M3 10.5L12 3l9 7.5V21a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1v-10.5Z"
      stroke={active ? "currentColor" : "currentColor"}
      strokeWidth="2"
      strokeLinejoin="round"
    />
  </svg>
);

const MailIcon = ({ active }: { active: boolean }) => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
    <path
      d="M4 6h16v12H4V6Z"
      stroke={active ? "currentColor" : "currentColor"}
      strokeWidth="2"
      strokeLinejoin="round"
    />
    <path
      d="M4 7l8 6 8-6"
      stroke={active ? "currentColor" : "currentColor"}
      strokeWidth="2"
      strokeLinejoin="round"
    />
  </svg>
);

const FolderIcon = ({ active }: { active: boolean }) => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
    <path
      d="M3 7a2 2 0 0 1 2-2h5l2 2h8a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7Z"
      stroke={active ? "currentColor" : "currentColor"}
      strokeWidth="2"
      strokeLinejoin="round"
    />
  </svg>
);

const MapIcon = ({ active }: { active: boolean }) => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
    <path
      d="M9 18l-6 3V6l6-3 6 3 6-3v15l-6 3-6-3Z"
      stroke={active ? "currentColor" : "currentColor"}
      strokeWidth="2"
      strokeLinejoin="round"
    />
    <path
      d="M9 3v15M15 6v15"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinejoin="round"
    />
  </svg>
);

export default function NavBar() {
  const { user } = useUser();
  return (
    <nav className="bn-wrap">
      <div className="bn-bar">
        <NavLink
          to="/home"
          className={({ isActive }) =>
            isActive ? "bn-item active" : "bn-item"
          }
        >
          {({ isActive }) => (
            <>
              <Icon>
                <span
                  className={
                    isActive ? "bn-activeColor bn-ico" : "bn-mutedColor bn-ico"
                  }
                >
                  <HomeIcon active={isActive} />
                </span>
              </Icon>
              {isActive && <span className="bn-label">Home</span>}
            </>
          )}
        </NavLink>

        <NavLink
          to="/messages"
          className={({ isActive }) =>
            isActive ? "bn-item active" : "bn-item"
          }
        >
          {({ isActive }) => (
            <>
              <Icon>
                <span
                  className={
                    isActive ? "bn-activeColor bn-ico" : "bn-mutedColor bn-ico"
                  }
                >
                  <MailIcon active={isActive} />
                </span>
              </Icon>
            </>
          )}
        </NavLink>

        <NavLink
          to="/files"
          className={({ isActive }) =>
            isActive ? "bn-item active" : "bn-item"
          }
        >
          {({ isActive }) => (
            <>
              <Icon>
                <span
                  className={
                    isActive ? "bn-activeColor bn-ico" : "bn-mutedColor bn-ico"
                  }
                >
                  <FolderIcon active={isActive} />
                </span>
              </Icon>
            </>
          )}
        </NavLink>

        <NavLink
          to="/map"
          className={({ isActive }) =>
            isActive ? "bn-item active" : "bn-item"
          }
        >
          {({ isActive }) => (
            <>
              <Icon>
                <span
                  className={
                    isActive ? "bn-mapActive bn-ico" : "bn-mutedColor bn-ico"
                  }
                >
                  <MapIcon active={isActive} />
                </span>
              </Icon>
              {isActive && <span className="bn-label">Map</span>}
            </>
          )}
        </NavLink>

        <NavLink
          to="/profile"
          className={({ isActive }) =>
            isActive ? "bn-item active" : "bn-item"
          }
        >
          {({ isActive }) => (
            <>
              <span className="bn-avatarWrap">
                <img
                  className={isActive ? "bn-avatar ring" : "bn-avatar"}
                  src={user?.profileImage || profile}
                  alt="Profile"
                />
              </span>
              {isActive && <span className="bn-label">Profile</span>}
            </>
          )}
        </NavLink>
      </div>
    </nav>
  );
}
