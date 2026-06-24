import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  addRecord,
  updateRecord,
  clearActiveRecord,
} from "../features/registry/registrySlice";

import {
  createRecord,
  modifyRecord,
} from "../firebase/firebaseService";

function EnrollmentForm() {
  const dispatch = useDispatch();
  const { activeRecord } = useSelector((state) => state.registryState);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    course: "",
    city: "",
  });

  const [error, setError] = useState("");

  useEffect(() => {
    if (activeRecord) {
      setFormData({
        name: activeRecord.name || "",
        email: activeRecord.email || "",
        course: activeRecord.course || "",
        city: activeRecord.city || "",
      });
    }
  }, [activeRecord]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const validateForm = () => {
    if (!formData.name.trim()) {
      setError("Full Name is required");
      return false;
    }
    if (!formData.email.trim()) {
      setError("Email Address is required");
      return false;
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email.trim())) {
      setError("Provide a valid email address");
      return false;
    }
    if (!formData.course.trim()) {
      setError("Program / Course is required");
      return false;
    }
    if (!formData.city.trim()) {
      setError("City Location is required");
      return false;
    }
    setError("");
    return true;
  };

  const resetForm = () => {
    setFormData({
      name: "",
      email: "",
      course: "",
      city: "",
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    try {
      if (activeRecord) {
        const updated = await modifyRecord(activeRecord.id, formData);
        dispatch(updateRecord(updated));
        dispatch(clearActiveRecord());
      } else {
        const created = await createRecord(formData);
        dispatch(addRecord(created));
      }
      resetForm();
    } catch (err) {
      setError("Firebase sync error, please try again.");
      console.error(err);
    }
  };

  const handleCancel = () => {
    dispatch(clearActiveRecord());
    resetForm();
    setError("");
  };

  return (
    <div className="glass-card">
      <h2>{activeRecord ? "Edit Profile" : "Register Profile"}</h2>

      <form onSubmit={handleSubmit} className="elegant-form">
        <div className="form-group">
          <label className="form-label">Full Name</label>
          <input
            type="text"
            name="name"
            className="elegant-input"
            placeholder="e.g. Liam Johnson"
            value={formData.name}
            onChange={handleChange}
          />
        </div>

        <div className="form-group">
          <label className="form-label">Email Address</label>
          <input
            type="email"
            name="email"
            className="elegant-input"
            placeholder="e.g. liam@example.com"
            value={formData.email}
            onChange={handleChange}
          />
        </div>

        <div className="form-group">
          <label className="form-label">Program / Course</label>
          <input
            type="text"
            name="course"
            className="elegant-input"
            placeholder="e.g. Software Engineering"
            value={formData.course}
            onChange={handleChange}
          />
        </div>

        <div className="form-group">
          <label className="form-label">City Location</label>
          <input
            type="text"
            name="city"
            className="elegant-input"
            placeholder="e.g. San Francisco"
            value={formData.city}
            onChange={handleChange}
          />
        </div>

        {error && (
          <div className="error-message">
            {error}
          </div>
        )}

        <div className="form-actions">
          <button type="submit" className="btn btn-primary">
            {activeRecord ? "Save" : "Register"}
          </button>

          {activeRecord && (
            <button
              type="button"
              onClick={handleCancel}
              className="btn btn-cancel"
            >
              Cancel
            </button>
          )}
        </div>
      </form>
    </div>
  );
}

export default EnrollmentForm;
