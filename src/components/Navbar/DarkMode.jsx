import React from "react";
import LightButton from "../../assets/website/light-mode-button.png";
import DarkButton from "../../assets/website/dark-mode-button.png";

const DarkMode = () => {
  const [theme, setTheme] = React.useState(
    localStorage.getItem("theme") ? localStorage.getItem("theme") : "light"
  );

  const element = document.documentElement;

  React.useEffect(() => {
    if (theme === "dark") {
      element.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      element.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [theme]);

  return (
    <div className="relative">
      {/* Light Mode Icon */}
      <img
        src={LightButton}
        alt="light"
        onClick={() => setTheme("dark")}
        className={`w-12 cursor-pointer transition-all duration-500 absolute right-0 z-20
          hover:scale-110 hover:drop-shadow-xl rounded-full
          ${theme === "dark" ? "opacity-0 scale-75" : "opacity-100 scale-100"}
        `}
      />

      {/* Dark Mode Icon */}
      <img
        src={DarkButton}
        alt="dark"
        onClick={() => setTheme("light")}
        className={`w-12 cursor-pointer transition-all duration-500 absolute right-0 
          hover:scale-110 hover:drop-shadow-xl rounded-full
          ${theme === "light" ? "opacity-0 scale-75" : "opacity-100 scale-100"}
        `}
      />
    </div>
  );
};

export default DarkMode;
