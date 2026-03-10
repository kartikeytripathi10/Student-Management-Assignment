import React from "react";
import { FaUserGraduate, FaChartBar, FaBook } from "react-icons/fa";

function Sidebar({ showSidebar }) {

  const menuItem = {
    padding: "10px 12px",
    borderRadius: "8px",
    cursor: "pointer",
    userSelect: "none",
    display: "flex",
    alignItems: "center",
    gap: "8px",
    color: "#555",
    transition: "all 0.2s ease",
    marginBottom: "10px"
  };

  const activeItem = {
    ...menuItem,
    background: "#0d6efd",
    color: "white"
  };

  return (
    <div
      className={`sidebar ${showSidebar ? "show-sidebar" : ""}`}
      style={{
        width: "220px",
        background: "#f8f9fa",
        height: "100vh",
        padding: "20px",
        borderRight: "1px solid #ddd",
        position: "fixed",
        top: 0,
        left: 0,
        transition: "0.3s",
        zIndex: 1000
      }}
    >

      <h4
        style={{
          marginBottom: "30px",
          color: "#1c7ed6",
          cursor: "pointer",
          userSelect: "none"
        }}
      >
        KartikeySS
      </h4>

      <div style={activeItem}>
        <FaUserGraduate /> Students
      </div>

      <div
        style={menuItem}
        onMouseEnter={(e) => e.currentTarget.style.background = "#e9ecef"}
        onMouseLeave={(e) => e.currentTarget.style.background = "transparent"}
      >
        <FaChartBar /> Progress
      </div>

      <div
        style={menuItem}
        onMouseEnter={(e) => e.currentTarget.style.background = "#e9ecef"}
        onMouseLeave={(e) => e.currentTarget.style.background = "transparent"}
      >
        <FaBook /> Lessons
      </div>

    </div>
  );
}

export default Sidebar;