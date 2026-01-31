import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { userAPI } from '../api/endpoints';
import 'bootstrap/dist/css/bootstrap.min.css';

const Profile = () => {
  const [profileData, setProfileData] = useState({
    name: '',
    email: '',
    phone: '',
    bio: '',
    dateOfBirth: ''
  });

  const [familyMembers, setFamilyMembers] = useState([]);
  const [newFamilyMember, setNewFamilyMember] = useState({ name: '', relationship: '', age: '' });
  const [editingMemberId, setEditingMemberId] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    fetchProfileData();
    fetchFamilyMembers();
  }, []);

  const fetchProfileData = async () => {
    try {
      const response = await userAPI.getProfile();
      setProfileData(response.data);
      setLoading(false);
    } catch (error) {
      toast.error('Failed to load profile data');
      if (error.response?.status === 401) {
        localStorage.removeItem('token');
        navigate('/login');
      }
      setLoading(false);
    }
  };

  const fetchFamilyMembers = async () => {
    try {
      const response = await userAPI.getFamilyMembers();
      setFamilyMembers(response.data);
    } catch (error) {
      toast.error('Failed to load family members');
    }
  };

  const handleProfileChange = (e) => {
    const { name, value } = e.target;
    setProfileData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSaveProfile = async (e) => {
    e.preventDefault();
    try {
      await userAPI.updateProfile(profileData);
      toast.success('Profile updated successfully');
    } catch (error) {
      toast.error('Failed to update profile');
    }
  };

  const handleAddFamilyMember = async (e) => {
    e.preventDefault();

    if (!newFamilyMember.name || !newFamilyMember.relationship || !newFamilyMember.age) {
      toast.error('All family member fields are required');
      return;
    }

    try {
      await userAPI.addFamilyMember(newFamilyMember);
      toast.success('Family member added successfully');
      setNewFamilyMember({ name: '', relationship: '', age: '' });
      fetchFamilyMembers();
    } catch (error) {
      toast.error('Failed to add family member');
    }
  };

  const handleDeleteFamilyMember = async (memberId) => {
    try {
      await userAPI.deleteFamilyMember(memberId);
      toast.success('Family member deleted successfully');
      fetchFamilyMembers();
    } catch (error) {
      toast.error('Failed to delete family member');
    }
  };

  const handleUpdateFamilyMember = async (memberId, updatedData) => {
    try {
      await userAPI.updateFamilyMember(memberId, updatedData);
      toast.success('Family member updated successfully');
      setEditingMemberId(null);
      fetchFamilyMembers();
    } catch (error) {
      toast.error('Failed to update family member');
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    toast.success('Logged out successfully');
    navigate('/login');
  };

  if (loading) {
    return (
      <div className="container d-flex justify-content-center align-items-center min-vh-100">
        <div className="spinner-border" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    );
  }

  return (
    <div className="container py-5">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2>My Profile</h2>
        <button className="btn btn-danger" onClick={handleLogout}>
          Logout
        </button>
      </div>

      {/* Profile Section */}
      <div className="card mb-4 shadow-sm">
        <div className="card-header bg-primary text-white">
          <h5 className="mb-0">Personal Information</h5>
        </div>
        <div className="card-body">
          <form onSubmit={handleSaveProfile}>
            <div className="row">
              <div className="col-md-6 mb-3">
                <label htmlFor="name" className="form-label">
                  Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  className="form-control"
                  value={profileData.name}
                  onChange={handleProfileChange}
                />
              </div>

              <div className="col-md-6 mb-3">
                <label htmlFor="email" className="form-label">
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  className="form-control"
                  value={profileData.email}
                  disabled
                />
              </div>

              <div className="col-md-6 mb-3">
                <label htmlFor="phone" className="form-label">
                  Phone
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  className="form-control"
                  value={profileData.phone || ''}
                  onChange={handleProfileChange}
                />
              </div>

              <div className="col-md-6 mb-3">
                <label htmlFor="dateOfBirth" className="form-label">
                  Date of Birth
                </label>
                <input
                  type="date"
                  id="dateOfBirth"
                  name="dateOfBirth"
                  className="form-control"
                  value={profileData.dateOfBirth || ''}
                  onChange={handleProfileChange}
                />
              </div>

              <div className="col-12 mb-3">
                <label htmlFor="bio" className="form-label">
                  Bio
                </label>
                <textarea
                  id="bio"
                  name="bio"
                  className="form-control"
                  rows="3"
                  value={profileData.bio || ''}
                  onChange={handleProfileChange}
                />
              </div>
            </div>

            <button type="submit" className="btn btn-primary">
              Save Profile
            </button>
          </form>
        </div>
      </div>

      {/* Family Members Section */}
      <div className="card shadow-sm">
        <div className="card-header bg-success text-white">
          <h5 className="mb-0">Family Members</h5>
        </div>
        <div className="card-body">
          {/* Add Family Member Form */}
          <form onSubmit={handleAddFamilyMember} className="mb-4">
            <div className="row">
              <div className="col-md-4 mb-3">
                <input
                  type="text"
                  placeholder="Name"
                  className="form-control"
                  value={newFamilyMember.name}
                  onChange={(e) => setNewFamilyMember((prev) => ({ ...prev, name: e.target.value }))}
                />
              </div>

              <div className="col-md-4 mb-3">
                <select
                  className="form-select"
                  value={newFamilyMember.relationship}
                  onChange={(e) => setNewFamilyMember((prev) => ({ ...prev, relationship: e.target.value }))}
                >
                  <option value="">Select Relationship</option>
                  <option value="Father">Father</option>
                  <option value="Mother">Mother</option>
                  <option value="Brother">Brother</option>
                  <option value="Sister">Sister</option>
                  <option value="Spouse">Spouse</option>
                  <option value="Child">Child</option>
                  <option value="Grandparent">Grandparent</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              <div className="col-md-3 mb-3">
                <input
                  type="number"
                  placeholder="Age"
                  className="form-control"
                  value={newFamilyMember.age}
                  onChange={(e) => setNewFamilyMember((prev) => ({ ...prev, age: e.target.value }))}
                />
              </div>

              <div className="col-md-1 mb-3">
                <button type="submit" className="btn btn-success w-100">
                  Add
                </button>
              </div>
            </div>
          </form>

          {/* Family Members List */}
          {familyMembers.length > 0 ? (
            <div className="row">
              {familyMembers.map((member) => (
                <div key={member.id} className="col-md-6 mb-3">
                  <div className="card border-light">
                    <div className="card-body">
                      {editingMemberId === member.id ? (
                        <form
                          onSubmit={(e) => {
                            e.preventDefault();
                            handleUpdateFamilyMember(member.id, {
                              name: member.name,
                              relationship: member.relationship,
                              age: member.age
                            });
                          }}
                        >
                          <div className="mb-2">
                            <input
                              type="text"
                              className="form-control form-control-sm mb-2"
                              value={member.name}
                              onChange={(e) =>
                                setFamilyMembers((prev) =>
                                  prev.map((m) => (m.id === member.id ? { ...m, name: e.target.value } : m))
                                )
                              }
                            />
                            <select
                              className="form-select form-select-sm mb-2"
                              value={member.relationship}
                              onChange={(e) =>
                                setFamilyMembers((prev) =>
                                  prev.map((m) => (m.id === member.id ? { ...m, relationship: e.target.value } : m))
                                )
                              }
                            >
                              <option value="Father">Father</option>
                              <option value="Mother">Mother</option>
                              <option value="Brother">Brother</option>
                              <option value="Sister">Sister</option>
                              <option value="Spouse">Spouse</option>
                              <option value="Child">Child</option>
                              <option value="Grandparent">Grandparent</option>
                              <option value="Other">Other</option>
                            </select>
                            <input
                              type="number"
                              className="form-control form-control-sm mb-2"
                              value={member.age}
                              onChange={(e) =>
                                setFamilyMembers((prev) =>
                                  prev.map((m) => (m.id === member.id ? { ...m, age: e.target.value } : m))
                                )
                              }
                            />
                          </div>
                          <button type="submit" className="btn btn-sm btn-primary me-2">
                            Save
                          </button>
                          <button
                            type="button"
                            className="btn btn-sm btn-secondary"
                            onClick={() => setEditingMemberId(null)}
                          >
                            Cancel
                          </button>
                        </form>
                      ) : (
                        <>
                          <h6 className="card-title mb-1">{member.name}</h6>
                          <p className="card-text mb-1">
                            <strong>Relationship:</strong> {member.relationship}
                          </p>
                          <p className="card-text mb-2">
                            <strong>Age:</strong> {member.age}
                          </p>
                          <button
                            className="btn btn-sm btn-warning me-2"
                            onClick={() => setEditingMemberId(member.id)}
                          >
                            Edit
                          </button>
                          <button
                            className="btn btn-sm btn-danger"
                            onClick={() => handleDeleteFamilyMember(member.id)}
                          >
                            Delete
                          </button>
                        </>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-muted">No family members added yet.</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default Profile;
