import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchCurrentUser, updateUser } from '../../Redux/User/userSlice';
import { LoadingSpinner, Alert } from '../Common';
import './UserProfile.css';

const UserProfile = () => {
  const dispatch = useDispatch();
  const { currentUser, updatestatus } = useSelector((state) => state.user);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    avatar: null,
  });

  const [message, setMessage] = useState(null);

  useEffect(() => {
    dispatch(fetchCurrentUser());
  }, [dispatch]);

  useEffect(() => {
    if (currentUser) {
      setFormData({
        name: currentUser.name || '',
        email: currentUser.email || '',
        phone: currentUser.phone || '',
        avatar: null, // Reset avatar to null to allow new uploads
      });
    }
  }, [currentUser]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevState) => ({
      ...prevState,
      [name]: value,
    }));
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    setFormData((prevState) => ({
      ...prevState,
      avatar: file,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const userData = new FormData();
    userData.append('name', formData.name);
    userData.append('email', formData.email);
    userData.append('phone', formData.phone);
    if (formData.avatar) {
      userData.append('avatar', formData.avatar);
    }

    dispatch(updateUser({ userId: currentUser._id, userData }));
  };

  useEffect(() => {
    if (updatestatus === 'succeeded') {
      setMessage({ type: 'success', text: 'Profile updated successfully!' });
    } else if (updatestatus === 'failed') {
      setMessage({ type: 'error', text: 'Something went wrong. Please try again.' });
    }
  }, [updatestatus]);

  return (
    <div className="user-profile">
      {(updatestatus === 'loading' && !currentUser) || updatestatus === 'loading' ? (
        <div className="profile-loading">
          <LoadingSpinner size="lg" />
        </div>
      ) : (
        <>
          <div className="profile-header">
            {currentUser?.avatarUrl ? (
              <img
                src={currentUser.avatarUrl}
                alt="avatar"
                className="profile-avatar"
              />
            ) : (
              <div className="profile-avatar placeholder">👤</div>
            )}
            <h2 className="profile-name">{currentUser?.name || 'Your Name'}</h2>
            <p className="profile-email">{currentUser?.email}</p>
          </div>

          {message && (
            <Alert
              type={message.type}
              title={message.type === 'success' ? 'Success' : 'Error'}
              message={message.text}
              dismissible={true}
              onClose={() => setMessage(null)}
            />
          )}

          <form className="profile-form" onSubmit={handleSubmit} encType="multipart/form-data">
            <div className="form-group">
              <label htmlFor="name">Name</label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                placeholder="Enter your name"
                required
              />
            </div>
            <div className="form-group">
              <label htmlFor="email">Email</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                placeholder="Enter your email"
                required
              />
            </div>
            <div className="form-group">
              <label htmlFor="phone">Phone</label>
              <input
                type="tel"
                id="phone"
                name="phone"
                value={formData.phone}
                onChange={handleInputChange}
                placeholder="Enter your phone number"
                required
              />
            </div>
            <div className="form-group">
              <label htmlFor="avatar">Profile Picture</label>
              <input
                type="file"
                id="avatar"
                name="avatar"
                accept="image/*"
                onChange={handleFileChange}
              />
            </div>
            <button type="submit" className="btn-primary update-btn" disabled={updatestatus === 'loading'}>
              {updatestatus === 'loading' ? <LoadingSpinner size="sm" /> : 'Update Profile'}
            </button>
          </form>
        </>
      )}
    </div>
  );
};

export default UserProfile;
