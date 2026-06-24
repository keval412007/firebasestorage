import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";

import EnrollmentForm from "../components/EnrollmentForm";
import RegistryList from "../components/RegistryList";

import { setRecords } from "../features/registry/registrySlice";
import { fetchRecords } from "../firebase/firebaseService";

function Dashboard() {
  const dispatch = useDispatch();
  const { records } = useSelector((state) => state.registryState);

  const [loading, setLoading] = useState(false);

  const loadRegistry = async () => {
    setLoading(true);
    try {
      const data = await fetchRecords();
      dispatch(setRecords(data));
    } catch (err) {
      console.error(err);
      alert("Failed to sync records from database.");
    }
    setLoading(false);
  };

  useEffect(() => {
    loadRegistry();
  }, []);

  const totalEntries = records ? records.length : 0;
  const uniqueCourses = records
    ? new Set(
        records
          .map((r) => r.course?.trim().toLowerCase())
          .filter((c) => c && c !== "")
      ).size
    : 0;
  const uniqueCities = records
    ? new Set(
        records
          .map((r) => r.city?.trim().toLowerCase())
          .filter((c) => c && c !== "")
      ).size
    : 0;

  return (
    <main className="dashboard-main">
      {/* Top Header Section */}
      <header className="dashboard-header">
        <div className="header-title-box">
          <div className="brand-logo-inline">
            <span>Aura Ledger</span>
          </div>
          <p>Monitor and register database records in real-time.</p>
        </div>
      </header>

      {/* Dynamic Statistics counters */}
      <section className="stats-grid">
        <div className="stat-card">
          <div className="stat-details">
            <h3>Total Profiles</h3>
            <div className="stat-val">{totalEntries}</div>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-details">
            <h3>Active Programs</h3>
            <div className="stat-val">{uniqueCourses}</div>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-details">
            <h3>Total Cities</h3>
            <div className="stat-val">{uniqueCities}</div>
          </div>
        </div>
      </section>

      {/* Two column grid view */}
      <section className="dashboard-grid">
        <EnrollmentForm />

        {loading ? (
          <div className="glass-card loading-box">
            <div className="spinner"></div>
            <p>Syncing active registers...</p>
          </div>
        ) : (
          <RegistryList />
        )}
      </section>
    </main>
  );
}

export default Dashboard;
