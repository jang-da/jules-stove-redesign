import React from 'react';
import NoticeSection from '../components/home/NoticeSection';
import EventSection from '../components/home/EventSection';
import './HomePage.css';

const HomePage = () => {
  return (
    <div className="home-grid">
      <aside className="notice-section-wrapper">
        <NoticeSection />
      </aside>
      <main className="main-content-section">
        <h3 className="section-title">최신 글</h3>
        <p>게시판 기능이 구현될 예정입니다.</p>
      </main>
      <aside className="event-section-wrapper">
        <EventSection />
      </aside>
    </div>
  );
};

export default HomePage;
