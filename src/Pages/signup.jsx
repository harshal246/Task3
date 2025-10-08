import React, { useState } from 'react';
import { FaEnvelope, FaLock, FaPhoneAlt, FaUser } from 'react-icons/fa';
import styles from '../Css/sign.module.css';
import { useNavigate } from 'react-router-dom';
import { setWithExpiry } from './setItem';

const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*])[A-Za-z\d!@#$%^&*]{8,16}$/;

export function Signup() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    username: '',
    lastname: '',
    email: '',
    password: '',
    phone: '',
    gender: '',
  });

  const [formErrors, setFormErrors] = useState({
    username: '',
    lastname: '',
    email: '',
    password: '',
    phone: '',
    gender: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));

    // Validation
    switch (name) {
      case 'username':
        setFormErrors((prev) => ({
          ...prev,
          username: value ? '' : 'Username is required',
        }));
        break;
      case 'lastname':
        setFormErrors((prev) => ({
          ...prev,
          lastname: value ? '' : 'Last name is required',
        }));
        break;
      case 'email':
        setFormErrors((prev) => ({
          ...prev,
          email: emailRegex.test(value) ? '' : 'Invalid email format',
        }));
        break;
      case 'password':
        setFormErrors((prev) => ({
          ...prev,
          password: passwordRegex.test(value)
            ? ''
            : 'Password must be 8-16 characters, include uppercase, lowercase, number, and special character',
        }));
        break;
      case 'phone':
        setFormErrors((prev) => ({
          ...prev,
          phone: value.length === 10 ? '' : 'Phone number must be 10 digits',
        }));
        break;
      case 'gender':
        setFormErrors((prev) => ({
          ...prev,
          gender: value ? '' : 'Please select a gender',
        }));
        break;
      default:
        break;
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Final validation
    if (
      formData.username &&
      formData.lastname &&
      emailRegex.test(formData.email) &&
      passwordRegex.test(formData.password) &&
      formData.phone.length === 10 &&
      formData.gender &&
      !Object.values(formErrors).some((err) => err)
    ) {
      setWithExpiry('data', formData, 30 * 60 * 1000); // store for 30 mins
      navigate('/Home');
    } else {
      alert('Please correct the errors in the form.');
    }
  };

  return (
    <div className={styles['form-container']}>
      <h2 className={styles['form-title']}>Sign Up</h2>
      <form onSubmit={handleSubmit}>
        {/* Username */}
        <div className={styles['form-group']}>
          <label className={styles['form-label']} htmlFor="username">
            First Name
          </label>
          <div className="input-group">
            <div className="input-group-text">
              <FaUser />
            </div>
            <input
              type="text"
              id="username"
              name="username"
              className={styles['form-input']}
              value={formData.username}
              onChange={handleChange}
              required
            />
          </div>
          {formErrors.username && <div className={styles['form-error']}>{formErrors.username}</div>}
        </div>

        {/* Last Name */}
        <div className={styles['form-group']}>
          <label className={styles['form-label']} htmlFor="lastname">
            Last Name
          </label>
          <div className="input-group">
            <div className="input-group-text">
              <FaUser />
            </div>
            <input
              type="text"
              id="lastname"
              name="lastname"
              className={styles['form-input']}
              value={formData.lastname}
              onChange={handleChange}
              required
            />
          </div>
          {formErrors.lastname && <div className={styles['form-error']}>{formErrors.lastname}</div>}
        </div>

        {/* Email */}
        <div className={styles['form-group']}>
          <label className={styles['form-label']} htmlFor="email">
            Email
          </label>
          <div className="input-group">
            <div className="input-group-text">
              <FaEnvelope />
            </div>
            <input
              type="email"
              id="email"
              name="email"
              className={styles['form-input']}
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>
          {formErrors.email && <div className={styles['form-error']}>{formErrors.email}</div>}
        </div>

        {/* Password */}
        <div className={styles['form-group']}>
          <label className={styles['form-label']} htmlFor="password">
            Password
          </label>
          <div className="input-group">
            <div className="input-group-text">
              <FaLock />
            </div>
            <input
              type="password"
              id="password"
              name="password"
              className={styles['form-input']}
              value={formData.password}
              onChange={handleChange}
              required
            />
          </div>
          {formErrors.password && <div className={styles['form-error']}>{formErrors.password}</div>}
        </div>

        {/* Phone */}
        <div className={styles['form-group']}>
          <label className={styles['form-label']} htmlFor="phone">
            Phone Number
          </label>
          <div className="input-group">
            <div className="input-group-text">
              <FaPhoneAlt />
            </div>
            <input
              type="tel"
              id="phone"
              name="phone"
              className={styles['form-input']}
              value={formData.phone}
              onChange={handleChange}
              required
              pattern="[0-9]{10}"
              title="Please enter a valid 10-digit phone number"
            />
          </div>
          {formErrors.phone && <div className={styles['form-error']}>{formErrors.phone}</div>}
        </div>

        {/* Gender */}
        <div className={styles['form-group']}>
          <label className={styles['form-label']} htmlFor="gender">
            Gender
          </label>
          <div className={styles['form-radio-group']}>
            <label>
              <input
                type="radio"
                name="gender"
                value="male"
                checked={formData.gender === 'male'}
                onChange={handleChange}
                required
              />
              Male
            </label>
            <label>
              <input
                type="radio"
                name="gender"
                value="female"
                checked={formData.gender === 'female'}
                onChange={handleChange}
              />
              Female
            </label>
            <label>
              <input
                type="radio"
                name="gender"
                value="other"
                checked={formData.gender === 'other'}
                onChange={handleChange}
              />
              Other
            </label>
          </div>
          {formErrors.gender && <div className={styles['form-error']}>{formErrors.gender}</div>}
        </div>

        <button type="submit" className={styles['form-submit']}>
          Sign Up
        </button>
      </form>
    </div>
  );
}
