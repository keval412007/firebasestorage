import { useDispatch, useSelector } from "react-redux";
import {
  removeRecord,
  setActiveRecord,
} from "../features/registry/registrySlice";
import { deleteRecord } from "../firebase/firebaseService";

function RegistryList() {
  const dispatch = useDispatch();
  const { records } = useSelector((state) => state.registryState);

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to remove this record from the ledger?"
    );
    if (!confirmDelete) return;

    try {
      await deleteRecord(id);
      dispatch(removeRecord(id));
    } catch (err) {
      console.error(err);
      alert("Failed to delete the ledger record.");
    }
  };

  const handleEdit = (record) => {
    dispatch(setActiveRecord(record));
  };

  const getInitials = (name) => {
    if (!name) return "?";
    const parts = name.trim().split(/\s+/);
    if (parts.length === 1) return parts[0].substring(0, 2).toUpperCase();
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  };

  const avatarGradients = [
    "linear-gradient(135deg, #6366f1 0%, #4f46e5 100%)",
    "linear-gradient(135deg, #10b981 0%, #059669 100%)",
    "linear-gradient(135deg, #ec4899 0%, #d946ef 100%)",
    "linear-gradient(135deg, #f59e0b 0%, #d97706 100%)",
    "linear-gradient(135deg, #06b6d4 0%, #0891b2 100%)",
    "linear-gradient(135deg, #ef4444 0%, #dc2626 100%)",
    "linear-gradient(135deg, #8b5cf6 0%, #6d28d9 100%)",
  ];

  const getGradient = (name) => {
    if (!name) return avatarGradients[0];
    let sum = 0;
    for (let i = 0; i < name.length; i++) {
      sum += name.charCodeAt(i);
    }
    return avatarGradients[sum % avatarGradients.length];
  };

  return (
    <div className="glass-card" style={{ flexGrow: 1 }}>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "24px",
        }}
      >
        <h2>Ledger Index</h2>
        {records.length > 0 && (
          <span
            style={{
              fontSize: "0.8rem",
              background: "#f1f5f9",
              border: "1px solid #e2e8f0",
              padding: "4px 10px",
              borderRadius: "12px",
              color: "var(--text-secondary)",
              fontWeight: 600,
            }}
          >
            Total: {records.length}
          </span>
        )}
      </div>

      {records.length === 0 ? (
        <div className="empty-box">
          <h3>Empty Ledger</h3>
          <p>Add some profiles to get started with the database ledger.</p>
        </div>
      ) : (
        <div className="table-container">
          <table className="elegant-table">
            <thead>
              <tr>
                <th>Profile</th>
                <th>Course</th>
                <th>City</th>
                <th style={{ textAlign: "right" }}>Actions</th>
              </tr>
            </thead>

            <tbody>
              {records.map((rec) => (
                <tr key={rec.id}>
                  <td>
                    <div className="student-profile">
                      <div
                        className="avatar-circle"
                        style={{ background: getGradient(rec.name) }}
                      >
                        {getInitials(rec.name)}
                      </div>
                      <div className="student-info">
                        <span className="student-name">{rec.name}</span>
                        <span className="student-email">{rec.email}</span>
                      </div>
                    </div>
                  </td>
                  <td>
                    <span className="course-badge">{rec.course}</span>
                  </td>
                  <td>
                    <span className="city-tag">{rec.city}</span>
                  </td>
                  <td>
                    <div
                      className="action-buttons"
                      style={{ justifyContent: "flex-end", gap: "10px" }}
                    >
                      <button
                        className="btn-text-action edit"
                        onClick={() => handleEdit(rec)}
                      >
                        Edit
                      </button>

                      <button
                        className="btn-text-action delete"
                        onClick={() => handleDelete(rec.id)}
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default RegistryList;
