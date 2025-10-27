import React, { useContext, useEffect, useState } from 'react';
import { Outlet, useNavigate, useLocation } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import RenterMenu from './RenterMenu';
import OwnerMenu from './OwnerMenu';
import AdminMenu from './AdminMenu';
import '../styles/MainLayout.css';
import { apiService } from '../services/genericService';
import { useTranslation } from 'react-i18next';

// פונקציית העזר שהועתקה מה-ProfileCard
const getFullImageUrl = (path) => {
  if (!path) return null;
  // ודא שהנתיב לשרת שלך נכון. אם התמונות נמצאות בתיקיה אחרת, שנה בהתאם.
  return `http://localhost:3000/uploads/profileImages/${path.replace(/^\/+/, '')}`;
};

function LanguageSwitcher() {
  const { i18n } = useTranslation();

  return (
    <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
      <button
        className="header-link"
        onClick={() => i18n.changeLanguage('he')}
        disabled={i18n.language === 'he'}
      >
        עברית
      </button>
      <button
        className="header-link"
        onClick={() => i18n.changeLanguage('en')}
        disabled={i18n.language === 'en'}
      >
        English
      </button>
    </div>
  );
}

function MainLayout() {
  const [unreadCount, setUnreadCount] = useState(0);
  const location = useLocation();
  const { user } = useContext(AuthContext); // נקבל את אובייקט ה-user
  const navigate = useNavigate();
  const { t } = useTranslation();

  useEffect(() => {
    if (user) {
      apiService.getByValue(
        'messages/unRead',
        {},
        (res) => setUnreadCount(res.length),
        (error) => console.log('error', error)
      );
    }
  }, [user]);

  const renderSidebar = () => {
    if (!user) return null;

    switch (user.role) {
      case 'renter':
        return <RenterMenu unreadCount={unreadCount} setUnreadCount={setUnreadCount} />;
      case 'owner':
        return <OwnerMenu unreadCount={unreadCount} setUnreadCount={setUnreadCount} />;
      case 'admin':
        return <AdminMenu unreadCount={unreadCount} setUnreadCount={setUnreadCount} />;
      default:
        return null;
    }
  };

  // נחשב את ה-src של תמונת הפרופיל כאן
  // אם למשתמש יש profileImage, נשתמש בה. אחרת, נשתמש בתמונת ברירת מחדל.
  const userProfileImageSrc = user?.profileImage
    ? getFullImageUrl(user.profileImage)
    : 'https://via.placeholder.com/50'; // תמונת ברירת מחדל קטנה יותר שמתאימה לכותרת

  return (
    <div className="header">
      <div className="mainLayout">
        {/* קבוצת האלמנטים בצד שמאל */}
        <div className="header-left-section">
          <button className="logoButton" onClick={() => navigate('/')}>
            <img src="/logo.png" alt="Logo" className="logoImage" />
          </button>
          <button className="header-link" onClick={() => navigate('/About')}>
            {t('about', 'About')}
          </button>
          <button className="header-link" onClick={() => navigate('/questions')}>
            {t('questions', 'Questions')}
          </button>
        </div>

        {/* קבוצת האלמנטים במרכז (תמונה ושם) */}
        <div className="header-center-section">
          {user ? (
            <div className="profile-display">
              <img
                src={userProfileImageSrc}
                alt={user.name ? `${user.name}'s Profile` : 'Profile Picture'}
                className="profile-image"
              />
              <span className="header-username">Hello {user.name}</span>
            </div>
          ) : null /* אם אין משתמש, לא נציג כלום במרכז */}
        </div>

        {/* קבוצת האלמנטים בצד ימין */}
        <div className="header-right-section">
          {user ? (
            // אם יש משתמש, נציג רק את מתג השפה
            <LanguageSwitcher />
          ) : (
            // אם אין משתמש, נציג כפתורי התחברות/הרשמה ומתג שפה
            <>
              <button
                className="header-link"
                onClick={() => navigate('/login', { state: { backgroundLocation: location } })}
              >
                {t('login', 'Login')}
              </button>
              <button
                className="header-link"
                onClick={() => navigate('/register', { state: { backgroundLocation: location } })}
              >
                {t('register', 'Register')}
              </button>
              <LanguageSwitcher />
            </>
          )}
        </div>
      </div>

      {renderSidebar()}

      <div className="content">
        <Outlet />
      </div>
    </div>
  );
}

export default MainLayout;