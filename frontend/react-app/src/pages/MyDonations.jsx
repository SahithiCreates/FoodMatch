import { useEffect, useState } from "react";
import {
  getMyDonations,
  deleteDonation,
} from "../apis";
import { getUser } from "./auth";
import DashboardCard from "./DonationCard";
import { getExpiryStatus } from "./expiryStatus";

function MyDonations() {
  const [donations, setDonations] = useState([]);
  const [filter, setFilter] = useState("ALL");
  const [sortBy, setSortBy] = useState("NONE");

  const user = getUser();

  useEffect(() => {
    loadMyDonations();
  }, []);

  const loadMyDonations = async () => {
    try {
      const data = await getMyDonations();
      setDonations(data);
    } catch (err) {
      console.log(err);
    }
  };

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this donation?"
    );

    if (!confirmDelete) return;

    try {
      await deleteDonation(id);

      setDonations((prev) =>
        prev.filter((d) => d._id !== id)
      );
    } catch (err) {
      console.log(err);
      alert("Failed to delete donation");
    }
  };

  // ANALYTICS
  const totalDonations = donations.length;

  const availableCount = donations.filter(
    (d) => d.status === "AVAILABLE"
  ).length;

  const claimedCount = donations.filter(
    (d) => d.status === "CLAIMED"
  ).length;

  const completedCount = donations.filter(
    (d) => d.status === "COMPLETED"
  ).length;

  const expiringSoonCount = donations.filter(
    (d) =>
      getExpiryStatus(d.expiryTime) ===
      "NEAR_EXPIRY"
  ).length;

  // FILTER
  const filteredDonations = donations.filter((d) => {
    if (filter === "ALL") return true;
    return d.status === filter;
  });

  // SORT
  const displayedDonations =
    sortBy === "EXPIRY"
      ? filteredDonations
          .filter((d) => d.status !== "COMPLETED")
          .sort(
            (a, b) =>
              new Date(a.expiryTime) -
              new Date(b.expiryTime)
          )
      : filteredDonations;

  return (
    <div className="container" style={{ paddingTop: "100px", paddingBottom: "80px", minHeight: "100vh" }}>
      <div style={{ textAlign: "center", marginBottom: "40px" }}>
        <h2 className="hero-title" style={{ fontSize: "2.5rem" }}>
          My <span className="text-gradient-primary">Donations</span>
        </h2>
        <p className="section-desc" style={{ marginTop: "12px", fontSize: "1.1rem" }}>
          Track, filter, and manage your listed food donations.
        </p>
      </div>

      {!user && <p style={{ textAlign: "center", color: "var(--text-muted)", fontSize: "1.1rem" }}>Please login to view your donations</p>}

      {/* ANALYTICS */}
      {user && (
        <>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
              gap: "24px",
              marginBottom: "48px",
            }}
          >
            {[
              { label: "Total Donations", count: totalDonations, color: "var(--primary)" },
              { label: "Available", count: availableCount, color: "#10B981" },
              { label: "Claimed", count: claimedCount, color: "#F59E0B" },
              { label: "Completed", count: completedCount, color: "#64748B" },
              { label: "Expiring Soon", count: expiringSoonCount, color: "#EF4444" },
            ].map((stat, i) => (
              <div
                key={i}
                style={{
                  backgroundColor: "white",
                  border: "1px solid var(--border-light)",
                  borderRadius: "var(--radius-lg)",
                  padding: "24px 20px",
                  textAlign: "center",
                  boxShadow: "var(--shadow-sm)",
                  transition: "transform 0.2s ease, box-shadow 0.2s ease",
                  cursor: "default"
                }}
                onMouseOver={(e) => {
                  e.currentTarget.style.transform = "translateY(-4px)";
                  e.currentTarget.style.boxShadow = "var(--shadow-md)";
                }}
                onMouseOut={(e) => {
                  e.currentTarget.style.transform = "translateY(0)";
                  e.currentTarget.style.boxShadow = "var(--shadow-sm)";
                }}
              >
                <h3 style={{ fontSize: "2.5rem", fontWeight: "800", color: stat.color, marginBottom: "8px", lineHeight: "1" }}>{stat.count}</h3>
                <p style={{ color: "var(--text-muted)", fontWeight: "500", fontSize: "0.95rem" }}>{stat.label}</p>
              </div>
            ))}
          </div>

          {/* FILTERS */}
          <div style={{ 
            display: "flex", 
            justifyContent: "space-between", 
            alignItems: "center",
            flexWrap: "wrap",
            gap: "16px",
            marginBottom: "32px",
            padding: "20px",
            backgroundColor: "white",
            borderRadius: "var(--radius-lg)",
            border: "1px solid var(--border-light)",
            boxShadow: "var(--shadow-sm)"
          }}>
            <div style={{ display: "flex", gap: "12px", alignItems: "center", flexWrap: "wrap" }}>
              <span style={{ fontWeight: "600", color: "var(--secondary)" }}>Filter by Status:</span>
              <select
                className="form-input form-select"
                value={filter}
                onChange={(e) => setFilter(e.target.value)}
                style={{ width: "auto", minWidth: "150px", padding: "8px 36px 8px 16px" }}
              >
                <option value="ALL">All Donations</option>
                <option value="AVAILABLE">Available</option>
                <option value="CLAIMED">Claimed</option>
                <option value="COMPLETED">Completed</option>
              </select>
            </div>

            <div style={{ display: "flex", gap: "12px", alignItems: "center", flexWrap: "wrap" }}>
              <span style={{ fontWeight: "600", color: "var(--secondary)" }}>Sort by:</span>
              <select
                className="form-input form-select"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                style={{ width: "auto", minWidth: "220px", padding: "8px 36px 8px 16px" }}
              >
                <option value="NONE">Newest Created (Default)</option>
                <option value="EXPIRY">Expiry (Soonest First)</option>
              </select>
            </div>
          </div>

          {/* DONATIONS */}
          {displayedDonations.length === 0 ? (
            <div style={{ textAlign: "center", padding: "64px 0", color: "var(--text-muted)", backgroundColor: "white", borderRadius: "var(--radius-lg)", border: "1px dashed var(--border-light)" }}>
              <div style={{ fontSize: "3rem", marginBottom: "16px" }}>📦</div>
              <h3 style={{ fontSize: "1.25rem", color: "var(--secondary)", marginBottom: "8px" }}>No donations found</h3>
              <p>Adjust your filters or list a new donation to see them here.</p>
            </div>
          ) : (
            <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
              {displayedDonations.map((d) => (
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
                    d.status === "AVAILABLE" || d.status === "CLAIMED"
                  }
                  actionLabel="Delete Tracking"
                  onAction={() => handleDelete(d._id)}
                >
                  {d.description}
                </DashboardCard>
              ))}
            </div>
          )}
        </>
      )}
    </div>
  );
}

export default MyDonations;