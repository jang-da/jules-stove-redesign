import React from 'react';
// Import Swiper React components
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';


// Import Swiper styles
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import './EventSection.css';

const EventSection = () => {
  // Placeholder data for events
  const events = [
    { id: 1, title: 'Event 1', imageUrl: 'https://via.placeholder.com/240x150/FF7800/FFFFFF?text=Stove+Event+1' },
    { id: 2, title: 'Event 2', imageUrl: 'https://via.placeholder.com/240x150/007BFF/FFFFFF?text=Stove+Event+2' },
    { id: 3, title: 'Event 3', imageUrl: 'https://via.placeholder.com/240x150/28A745/FFFFFF?text=Stove+Event+3' },
  ];

  return (
    <div className="event-section">
      <h3 className="section-title">이벤트</h3>
      <Swiper
        modules={[Navigation, Pagination, Autoplay]}
        spaceBetween={30}
        slidesPerView={1}
        navigation
        pagination={{ clickable: true }}
        loop={true}
        autoplay={{
          delay: 3000,
          disableOnInteraction: false,
        }}
      >
        {events.map(event => (
          <SwiperSlide key={event.id}>
            <a href={`/events/${event.id}`}>
              <img src={event.imageUrl} alt={event.title} className="event-image" />
            </a>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default EventSection;
