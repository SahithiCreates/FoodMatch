import { useEffect, useState } from "react";
import { getDonations, claimDonation } from "../apis";
import { getUser } from "./auth";
import DashboardCard from "./DonationCard";
import { useNavigate } from "react-router-dom";
import '../index.css';

export default function DonationsList() {
  const [donations, setDonations] = useState([]);
  const [filter, setFilter] = useState("ALL");
  const [sortBy, setSortBy] = useState("LATEST"); // LATEST, EXPIRY
  const [search, setSearch] = useState("");

  const navigate = useNavigate();
  const user = getUser();

  useEffect(() => {
    loadDonations();
  }, []);

  const loadDonations = async () => {
    try {
      const data = await getDonations();
      setDonations(data);
    } catch (err) {
      console.log(err);
    }
  };

  const handleClaim = async (id) => {
    try {
      await claimDonation(id);

      setDonations((prev) =>
        prev.map((d) =>
          d._id === id
            ? {
                ...d,
                status: "CLAIMED",
                claimedBy: {
                  name: user?.name,
                },
              }
            : d
        )
      );
    } catch (err) {
      alert("Failed to claim");
    }
  };

  // FILTER + SEARCH
  const filteredDonations = donations.filter((d) => {
    const matchesFilter = filter === "ALL" || d.status === filter;

    const matchesSearch =
      d.foodName?.toLowerCase().includes(search.toLowerCase()) ||
      d.location?.toLowerCase().includes(search.toLowerCase());

    return matchesFilter && matchesSearch;
  });

  // SORT
  const baseForSort = sortBy === "EXPIRY" 
    ? filteredDonations.filter(d => d.status !== "COMPLETED") 
    : [...filteredDonations];

  const displayedDonations = baseForSort.sort((a, b) => {
    if (sortBy === "EXPIRY") {
      return new Date(a.expiryTime) - new Date(b.expiryTime);
    }
    return -1;
  });
  
  if (sortBy === "LATEST") {
      // Just reverse the loaded list
      displayedDonations.reverse();
  }

  // Common Button Style
  const navBtnStyle = {
    padding: "10px 20px",
    borderRadius: "var(--radius-md)",
    fontWeight: "600",
    fontSize: "0.95rem",
    cursor: "pointer",
    border: "none",
    transition: "all 0.2s ease"
  };

  const pillStyle = (isActive) => ({
    padding: "8px 16px",
    borderRadius: "4px",
    fontWeight: "600",
    fontSize: "0.9rem",
    cursor: "pointer",
    border: isActive ? "2px solid var(--secondary)" : "1px solid var(--border-light)",
    backgroundColor: isActive ? "var(--secondary)" : "white",
    color: isActive ? "white" : "var(--text-muted)",
    transition: "all 0.2s ease"
  });

  return (
    <div style={{ backgroundColor: "var(--bg-main)", minHeight: "100vh", paddingBottom: "60px" }}>
      {/* Top Header & Actions Section */}
      <div style={{ 
        backgroundColor: "white", 
        borderBottom: "1px solid var(--border-light)",
        padding: "24px 0",
        marginBottom: "32px",
        boxShadow: "var(--shadow-sm)"
      }}>
        <div className="container" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "20px" }}>
          <div>
            <h2 style={{ fontSize: "2rem", fontWeight: "700", color: "var(--secondary)", margin: "0 0 4px 0" }}>
              Donation Hub
            </h2>
            <p style={{ color: "var(--text-muted)", margin: 0 }}>
              {user?.role === "NGO" ? "Find and claim surplus food near you." : "Manage your contributions and create new donations."}
            </p>
          </div>

          {/* ACTIONS ON TOP */}
          <div style={{ display: "flex", gap: "12px" }}>
            {user?.role === "DONOR" && (
              <>
                <button
                  onClick={() => navigate("/my-donations")}
                  style={{...navBtnStyle, backgroundColor: "white", border: "2px solid var(--primary)", color: "var(--primary)" }}
                  onMouseOver={e => {e.currentTarget.style.backgroundColor = "rgba(16,185,129,0.05)"}}
                  onMouseOut={e => {e.currentTarget.style.backgroundColor = "white"}}
                >
                  My Donations
                </button>
                <button
                  onClick={() => navigate("/createdonation")}
                  style={{...navBtnStyle, backgroundColor: "var(--primary)", color: "white", boxShadow: "0 4px 14px 0 rgba(16, 185, 129, 0.39)"}}
                  onMouseOver={e => {e.currentTarget.style.transform = "translateY(-2px)"}}
                  onMouseOut={e => {e.currentTarget.style.transform = "translateY(0)"}}
                >
                  + Create Donation
                </button>
              </>
            )}

            {user?.role === "NGO" && (
              <button
                onClick={() => navigate("/myclaims")}
                style={{...navBtnStyle, backgroundColor: "var(--primary)", color: "white", boxShadow: "0 4px 14px 0 rgba(16, 185, 129, 0.39)"}}
                onMouseOver={e => {e.currentTarget.style.transform = "translateY(-2px)"}}
                onMouseOut={e => {e.currentTarget.style.transform = "translateY(0)"}}
              >
                My Claims
              </button>
            )}
            
            {/* Logout/Back placeholder if needed but skipping to keep layout clean */}
          </div>
        </div>
      </div>

      <div className="container">
        {/* INTERACTIVE FILTER & SEARCH UI */}
        <div style={{ 
          display: "flex", 
          justifyContent: "space-between", 
          alignItems: "center", 
          marginBottom: "32px",
          flexWrap: "wrap",
          gap: "20px"
        }}>
          
          <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
            <span style={{ fontWeight: "600", color: "var(--text-main)" }}>Sort by:</span>
            <div style={{ display: "flex", gap: "8px" }}>
              <button 
                style={pillStyle(sortBy === "LATEST")}
                onClick={() => setSortBy("LATEST")}
              >
                Latest
              </button>
              <button 
                style={pillStyle(sortBy === "EXPIRY")}
                onClick={() => setSortBy("EXPIRY")}
              >
                Ends soon
              </button>
            </div>
            
            <div style={{ width: "1px", height: "24px", backgroundColor: "var(--border-light)", margin: "0 8px" }}></div>
            
            <div style={{ display: "flex", gap: "8px" }}>
              <button 
                style={pillStyle(filter === "ALL")}
                onClick={() => setFilter("ALL")}
              >
                All
              </button>
              <button 
                style={pillStyle(filter === "AVAILABLE")}
                onClick={() => setFilter("AVAILABLE")}
              >
                Available
              </button>
              <button 
                style={pillStyle(filter === "CLAIMED")}
                onClick={() => setFilter("CLAIMED")}
              >
                Claimed
              </button>
            </div>
          </div>

          <div>
            <input
              type="text"
              placeholder="Search food or location..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              style={{
                padding: "10px 16px",
                width: "280px",
                borderRadius: "var(--radius-md)",
                border: "1px solid var(--border-light)",
                fontSize: "0.95rem",
                outline: "none",
                fontFamily: "inherit",
              }}
              onFocus={e => e.currentTarget.style.borderColor = "var(--primary)"}
              onBlur={e => e.currentTarget.style.borderColor = "var(--border-light)"}
            />
          </div>
        </div>

        {/* DONATIONS LIST */}
        <div style={{ maxWidth: "900px", margin: "0 auto" }}>
          {displayedDonations.length === 0 ? (
            <div style={{ 
              textAlign: "center", 
              padding: "60px 20px", 
              backgroundColor: "white", 
              borderRadius: "var(--radius-lg)",
              border: "1px dashed var(--border-light)",
              color: "var(--text-muted)"
            }}>
              <h3 style={{ margin: "0 0 8px 0", color: "var(--secondary)" }}>No donations found</h3>
              <p style={{ margin: 0 }}>Try adjusting your filters or search terms.</p>
            </div>
          ) : (
            displayedDonations.map((d) => (
              <DashboardCard
                key={d._id}
                title={d.foodName}
                quantity={d.quantity}
                location={d.location}
                status={d.status}
                expiryTime={d.expiryTime}
                createdAt={d.createdAt}
                donorName={d.donorId?.name}
                claimedBy={d.claimedBy?.name}
                showAction={
                  user?.role === "NGO" &&
                  d.status === "AVAILABLE"
                }
                actionLabel="Claim Donation"
                onAction={() => handleClaim(d._id)}
              >
                {d.description}
              </DashboardCard>
            ))
          )}
        </div>
      </div>
    </div>
  );
}