import React from 'react';
import './NoticeSection.css';

const NoticeSection = () => {
  // Placeholder data
  const notices = [
    { id: 1, title: '[필독] 커뮤니티 이용 규칙 안내', date: '2024-01-01' },
    { id: 2, title: '서버 점검 및 업데이트 안내 (02/15)', date: '2024-02-14' },
    { id: 3, title: '새로운 이벤트 "겨울 축제" 시작!', date: '2024-02-15' },
    { id: 4, title: '보안 강화 캠페인 안내', date: '2024-02-10' },
    { id: 5, title: '2월의 우수 게시글 발표', date: '2024-03-01' },
  ];

  return (
    <div className="notice-section">
      <h3 className="section-title">공지사항</h3>
      <ul className="notice-list">
        {notices.map((notice) => (
          <li key={notice.id} className="notice-item">
            <a href={`/notices/${notice.id}`}>{notice.title}</a>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default NoticeSection;
