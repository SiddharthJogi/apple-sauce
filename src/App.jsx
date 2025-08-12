import React, { useState, useEffect, createContext, useContext, useCallback } from "react";

/* ---------------- CONTEXT ---------------- */
const AppContext = createContext();

/* ---------------- CUSTOM HOOK ---------------- */
const useRandomUser = () => {
  const [user, setUser] = useState(null);

  const fetchUser = useCallback(async () => {
    try {
      setUser(null); // show loading state
      const res = await fetch("https://randomuser.me/api/");
      const data = await res.json();
      setUser({ ...data.results[0], key: Date.now() });
    } catch (err) {
      console.error(err);
    }
  }, []);

  useEffect(() => {
    fetchUser();
  }, [fetchUser]);

  return { user, fetchUser };
};

/* ---------------- PROVIDER (handles dark class on <html>) ---------------- */
const AppProvider = ({ children }) => {
  const [theme, setTheme] = useState("light");
  const { user, fetchUser } = useRandomUser();

  // keep a proper "dark" class on documentElement so Tailwind's dark: variants work
  useEffect(() => {
    console.log("Theme changed to:", theme);
    if (theme === "dark") {
      document.documentElement.classList.add("dark");
      console.log("Added dark class to html");
    } else {
      document.documentElement.classList.remove("dark");
      console.log("Removed dark class from html");
    }
  }, [theme]);

  const toggleTheme = () => {
    console.log("Toggle theme clicked, current theme:", theme);
    const newTheme = theme === "light" ? "dark" : "light";
    console.log("Setting new theme to:", newTheme);
    setTheme(newTheme);
  };

  return (
    <AppContext.Provider value={{ theme, toggleTheme, user, fetchUser }}>
      {children}
    </AppContext.Provider>
  );
};

/* ---------------- COMPONENTS ---------------- */
const UserCard = () => {
  const { user } = useContext(AppContext);

  if (!user) {
    return (
      <div className="flex flex-col items-center">
        <div className="w-10 h-10 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
        <p className="mt-3 text-lg">Fetching user...</p>
      </div>
    );
  }

  return (
    <div
      key={user.key}
      className="p-6 border-2 rounded-xl max-w-xs text-center shadow-lg animate-fadeIn"
      style={{
        backgroundColor: 'var(--bg-secondary)',
        color: 'var(--text-primary)',
        borderColor: 'var(--border-color)'
      }}
    >
      <img
        src={user.picture.large}
        alt="user"
        className="rounded-full mb-3 mx-auto border-4"
        style={{ borderColor: 'var(--border-color)' }}
      />
      <h3 className="text-xl font-semibold" style={{ color: 'var(--text-primary)' }}>
        {user.name.first} {user.name.last}
      </h3>
      <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>{user.email}</p>
      <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>{user.location.country}</p>
    </div>
  );
};

const Controls = () => {
  const { fetchUser, toggleTheme, theme } = useContext(AppContext);
  return (
    <div className="mt-5 flex flex-col gap-3 items-center">
      <div className="text-sm" style={{ color: 'var(--text-secondary)' }}>
        Current theme: {theme}
      </div>
      <div className="flex gap-3">
        <button
          onClick={fetchUser}
          className="px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-lg transition"
        >
          Get New User
        </button>
        <button
          onClick={toggleTheme}
          className="px-4 py-2 bg-gray-700 hover:bg-gray-800 text-white rounded-lg transition"
        >
          Switch to {theme === "light" ? "Dark" : "Light"} Mode
        </button>
      </div>
    </div>
  );
};

/* ---------------- APP ---------------- */
const App = () => {
  // we don't need to manage dark styling here because .dark is on <html>
  return (
    <div 
      className="min-h-screen flex flex-col items-center justify-center transition-colors duration-300"
      style={{
        backgroundColor: 'var(--bg-primary)',
        color: 'var(--text-primary)'
      }}
    >
      <h1 className="text-3xl font-bold mb-5" style={{ color: 'var(--text-primary)' }}>Random User Fetcher</h1>
      <UserCard />
      <Controls />
    </div>
  );
};

export default function RootApp() {
  return (
    <AppProvider>
      <App />
    </AppProvider>
  );
}
