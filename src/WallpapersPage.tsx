import React from 'react';
import logo from './assets/4bd3d4af-bf64-4128-a2d2-bbd7370d8939-removebg-preview.png';
import './WallpapersPage.css';

const images = [
  'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1500534623283-312aade485b7?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=800&q=80',
];

const WallpapersPage: React.FC = () => {
  return (
    <div className="wallpapers-page">
      <header className="header">
        <img src={logo} alt="Logo" className="logo" />
        <h1>GorePhotography</h1>
        <nav className="nav-links">
          <a href="#home">Home</a>
          <a href="#gallery">Gallery</a>
          <a href="#about">About</a>
        </nav>
      </header>
      <p className="subtitle">Enjoy this small collection we curated for you.</p>
      <div className="photos-section">
        <h2>Our photos</h2>
      </div>
      <div className="images-list">
        {images.map((src, index) => (
          <div key={index} className="image-container">
            <img src={src} alt={`Wallpaper ${index + 1}`} className="wallpaper-image" />
          </div>
        ))}
      </div>
    </div>
  );
};

export default WallpapersPage;
