import React from "react";
import { getExpiryStatus } from "./expiryStatus";

export default function DashboardCard({
  title,
  quantity,
  location,
  status,
  expiryTime,
  createdAt,
  donorName,
  claimedBy,
  showExpiry = true,
  children,
  showAction = false,
  actionLabel = "Action",
  onAction,
}) {
  const getStatusColor = (status) => {
    switch (status) {
      case "AVAILABLE": return "#10B981"; 
      case "CLAIMED": return "#F59E0B"; 
      case "COMPLETED": return "#EF4444"; 
      default: return "#1E293B";
    }
  };

  const getStatusBg = (status) => {
    switch (status) {
      case "AVAILABLE": return "rgba(16, 185, 129, 0.1)";
      case "CLAIMED": return "rgba(245, 158, 11, 0.1)";
      case "COMPLETED": return "rgba(239, 68, 68, 0.1)";
      default: return "transparent";
    }
  };

  const expiryStatus = getExpiryStatus(expiryTime);
  const hideExpiry = status === "COMPLETED";

  const getBadgeColor = (status) => {
    switch (status) {
      case "EXPIRED": return "#EF4444";
      case "NEAR_EXPIRY": return "#F59E0B";
      case "SAFE": return "#10B981";
      default: return "#94A3B8";
    }
  };
  
  const getBadgeBg = (status) => {
    switch (status) {
      case "EXPIRED": return "rgba(239, 68, 68, 0.1)";
      case "NEAR_EXPIRY": return "rgba(245, 158, 11, 0.1)";
      case "SAFE": return "rgba(16, 185, 129, 0.1)";
      default: return "rgba(148, 163, 184, 0.1)";
    }
  };

  const getBadgeText = (status) => {
    switch (status) {
      case "EXPIRED": return "Expired";
      case "NEAR_EXPIRY": return "Ends soon";
      case "SAFE": return "Fresh";
      default: return "";
    }
  };

  return (
    <div style={{
      display: "flex",
      flexDirection: "column",
      margin: "0 0 20px 0",
      backgroundColor: "#fff",
      borderRadius: "var(--radius-lg)",
      boxShadow: "var(--shadow-md)",
      border: "1px solid var(--border-light)",
      overflow: "hidden",
      fontFamily: "var(--font-sans, Inter, sans-serif)",
      transition: "transform 0.2s ease, box-shadow 0.2s ease"
    }}>
      <div style={{ display: "flex", width: "100%", background: "#fff" }}>
        
        {/* LEFT SECTION (Quantity) */}
        <div style={{
          width: "140px",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          borderRight: "2px dashed var(--border-light)",
          padding: "24px 16px",
          position: "relative"
        }}>
          <h2 style={{ 
            fontSize: "1.5rem", 
            fontWeight: "800", 
            color: "var(--secondary)", 
            margin: "0",
            lineHeight: 1.2,
            textAlign: "center",
            wordWrap: "break-word",
            width: "100%",
            padding: "0 4px"
          }}>
            {quantity || "0"}
          </h2>
          
          {/* Top Notch */}
          <div style={{
            position: "absolute",
            top: "-10px",
            right: "-10px",
            width: "20px",
            height: "20px",
            borderRadius: "50%",
            backgroundColor: "var(--bg-main)",
            boxShadow: "inset 0 -2px 4px rgba(0,0,0,0.05)"
          }}></div>
          
          {/* Bottom Notch */}
          <div style={{
            position: "absolute",
            bottom: "-10px",
            right: "-10px",
            width: "20px",
            height: "20px",
            borderRadius: "50%",
            backgroundColor: "var(--bg-main)",
            boxShadow: "inset 0 2px 4px rgba(0,0,0,0.05)"
          }}></div>
        </div>

        {/* MIDDLE & RIGHT SECTION */}
        <div style={{ 
          flex: 1, 
          display: "flex", 
          padding: "20px 24px",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "24px"
        }}>
          
          {/* Info Side */}
          <div style={{ display: "flex", flexDirection: "column", gap: "8px", flex: 1 }}>
            
            {/* Status & Donor Info */}
            <div style={{ display: "flex", alignItems: "center", gap: "10px", flexWrap: "wrap" }}>
              <span style={{
                padding: "4px 8px",
                borderRadius: "4px",
                fontSize: "0.75rem",
                fontWeight: "600",
                color: getStatusColor(status),
                backgroundColor: getStatusBg(status)
              }}>
                {status}
              </span>
              
              {donorName && (
                <span style={{ fontSize: "0.85rem", color: "var(--text-muted)", fontWeight: "500" }}>
                  Listed by {donorName}
                </span>
              )}
            </div>

            {/* Title */}
            <h3 style={{ 
              fontSize: "1.25rem", 
              fontWeight: "700", 
              color: "var(--secondary)", 
              margin: 0
            }}>
              {title}
            </h3>

            {/* Badges Flow */}
            <div style={{ display: "flex", alignItems: "center", gap: "8px", flexWrap: "wrap", marginTop: "4px" }}>
              {!hideExpiry && showExpiry && expiryTime && expiryStatus && (
                <span style={{
                  padding: "2px 8px",
                  borderRadius: "4px",
                  fontSize: "0.75rem",
                  fontWeight: "600",
                  backgroundColor: getBadgeBg(expiryStatus),
                  color: getBadgeColor(expiryStatus)
                }}>
                  {getBadgeText(expiryStatus)}
                </span>
              )}
            </div>
          </div>
          
          {/* Action Button Side */}
          <div style={{ flexShrink: 0 }}>
            {showAction ? (
              <button
                onClick={onAction}
                style={{
                  backgroundColor: "#EF4444", 
                  color: "white",
                  padding: "12px 24px",
                  borderRadius: "var(--radius-md)",
                  border: "none",
                  fontWeight: "600",
                  fontSize: "1rem",
                  cursor: "pointer",
                  transition: "all 0.2s ease",
                  boxShadow: "0 4px 6px -1px rgba(239, 68, 68, 0.2)"
                }}
                onMouseOver={(e) => {
                  e.currentTarget.style.backgroundColor = "#DC2626";
                  e.currentTarget.style.transform = "translateY(-1px)";
                }}
                onMouseOut={(e) => {
                  e.currentTarget.style.backgroundColor = "#EF4444";
                  e.currentTarget.style.transform = "translateY(0)";
                }}
              >
                {actionLabel}
              </button>
            ) : (
                <div style={{
                  padding: "12px 24px",
                  borderRadius: "var(--radius-md)",
                  border: `1px solid ${getStatusColor(status)}`,
                  fontWeight: "600",
                  fontSize: "1rem",
                  color: getStatusColor(status),
                  backgroundColor: getStatusBg(status),
                  textAlign: "center"
                }}>
                  {status === "CLAIMED" 
                    ? `Claimed by ${claimedBy || "NGO"}` 
                    : status === "AVAILABLE" 
                      ? "Available" 
                      : status === "COMPLETED"
                        ? "Completed"
                        : "Unavailable"}
                </div>
            )}
          </div>

        </div>
      </div>

      {/* FOOTER STRIP */}
      <div style={{
        backgroundColor: "var(--bg-main)",
        padding: "12px 24px",
        borderTop: "1px solid var(--border-light)",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center"
      }}>
        <div style={{ color: "var(--text-muted)", fontSize: "0.85rem", flex: 1, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
          {location ? `Pick up: ${location}` : "Location not specified"} 
          {children && ` • ${children}`}
        </div>
        {createdAt && (
          <div style={{ 
            fontSize: "0.85rem", 
            fontWeight: "500",
            color: "var(--text-muted)", 
            marginLeft: "16px"
          }}>
            Added on {new Date(createdAt).toLocaleDateString()}
          </div>
        )}
      </div>
    </div>
  );
}