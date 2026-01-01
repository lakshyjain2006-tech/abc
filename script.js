// Minimal JavaScript for essential functionality
document.addEventListener('DOMContentLoaded', function() {
  // Set current year
  const yearElement = document.getElementById('current-year');
  if (yearElement) yearElement.textContent = new Date().getFullYear();
  
  // Smooth scroll for navigation
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', function(e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        
        // Close mobile menu after clicking a link
        const navMenu = document.getElementById('nav-menu');
        const hamburger = document.getElementById('hamburger');
        if (navMenu && hamburger) {
          navMenu.classList.remove('active');
          hamburger.classList.remove('active');
        }
      }
    });
  });
  
  // Mobile menu toggle
  const hamburger = document.getElementById('hamburger');
  const navMenu = document.getElementById('nav-menu');
  if (hamburger && navMenu) {
    hamburger.addEventListener('click', () => {
      navMenu.classList.toggle('active');
      hamburger.classList.toggle('active');
    });
  }
  
  // Form submission
  const form = document.getElementById('contact-form');
  if (form) {
    form.addEventListener('submit', function(e) {
      e.preventDefault();
      const name = document.getElementById('name').value;
      alert(`Thank you ${name}! We'll be in touch soon.`);
      form.reset();
    });
  }
  
  // Initialize events
  showEvents('past');
  
  // Add animation delays
  document.querySelectorAll('.feature-card').forEach((card, index) => {
    card.style.setProperty('--delay', index);
  });
  
  document.querySelectorAll('.team-member').forEach((member, index) => {
    member.style.setProperty('--delay', index);
  });
  
  document.querySelectorAll('.event-card').forEach((card, index) => {
    card.style.setProperty('--delay', index);
  });
});

// Event tabs functionality
function showEvents(type) {
  document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
  const activeBtn = document.querySelector(`[onclick="showEvents('${type}')"]`);
  if (activeBtn) activeBtn.classList.add('active');
  
  const allEvents = document.querySelectorAll('.event-card');
  allEvents.forEach(card => {
    const status = card.querySelector('.event-status');
    if (status) {
      if (type === 'past' && status.classList.contains('completed')) {
        card.style.display = 'grid';
      } else if (type === 'upcoming' && status.classList.contains('upcoming')) {
        card.style.display = 'grid';
      } else {
        card.style.display = 'none';
      }
    }
  });
}

// Scroll to section function
function scrollToSection(sectionId) {
  const element = document.getElementById(sectionId);
  if (element) {
    element.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

// Event modal functions
function openEventModal(eventId) {
  const eventData = {
    web3wave: {
      title: 'Web 3 Wave',
      date: 'December 15, 2023',
      time: '6:00 PM',
      location: 'AITR Main Auditorium',
      attendees: '150+',
      image: 'event/web3.png',
      description: 'An immersive exploration into the future of decentralized web technologies and blockchain innovation. This event brought together industry experts, students, and blockchain enthusiasts to discuss the latest trends in Web3, including DeFi protocols, NFTs, and decentralized applications.'
    },
    blockathon: {
      title: 'Block-a-thon',
      date: 'November 28, 2023',
      time: 'All Weekend',
      location: 'AITR Innovation Center',
      attendees: '80+',
      image: 'event/block.png',
      description: 'A 48-hour intensive blockchain hackathon featuring industry mentors and exciting prizes. Teams competed to build innovative blockchain solutions, smart contracts, and DApps.'
    },
    web3verse: {
      title: 'Web-3-verse',
      date: 'October 12, 2023',
      time: '4:00 PM',
      location: 'AITR Tech Hub',
      attendees: '120+',
      image: 'event/verse.png',
      description: 'A comprehensive deep dive into the metaverse, NFTs, and Web3 ecosystem fundamentals. This educational event covered virtual reality integration with blockchain and digital asset creation.'
    },
    careerfair: {
      title: 'Blockchain Career Fair',
      date: 'March 15, 2024',
      time: '10:00 AM',
      location: 'AITR Campus',
      attendees: 'Registration Open',
      image: 'logo.png',
      description: 'Connect with top blockchain companies and explore exciting career opportunities in the Web3 space. This upcoming event will feature recruitment booths from leading blockchain companies.'
    },
    defiworkshop: {
      title: 'DeFi Workshop',
      date: 'April 22, 2024',
      time: '3:00 PM',
      location: 'AITR Lab Complex',
      attendees: 'Registration Open',
      image: 'logo.png',
      description: 'Learn about decentralized finance protocols and yield farming strategies in this hands-on workshop. Participants will explore DeFi platforms and learn to interact with popular protocols.'
    }
  };

  const event = eventData[eventId];
  if (event) {
    const modalContent = `
      <div class="event-detail">
        <img src="${event.image}" alt="${event.title}">
        <h2>${event.title}</h2>
        <div class="event-info">
          <div class="info-item">
            <i class="fas fa-calendar"></i>
            <span>${event.date}</span>
          </div>
          <div class="info-item">
            <i class="fas fa-clock"></i>
            <span>${event.time}</span>
          </div>
          <div class="info-item">
            <i class="fas fa-map-marker-alt"></i>
            <span>${event.location}</span>
          </div>
          <div class="info-item">
            <i class="fas fa-users"></i>
            <span>${event.attendees}</span>
          </div>
        </div>
        <p>${event.description}</p>
      </div>
    `;
    
    const modalContentElement = document.getElementById('modalContent');
    const eventModal = document.getElementById('eventModal');
    if (modalContentElement && eventModal) {
      modalContentElement.innerHTML = modalContent;
      eventModal.style.display = 'block';
    }
  }
}

function closeEventModal() {
  const eventModal = document.getElementById('eventModal');
  if (eventModal) {
    eventModal.style.display = 'none';
  }
}

// Photos modal function
function openPhotosModal(eventId) {
  const photosData = {
    web3wave: {
      title: 'Web 3 Wave - Event Photos',
      photos: ['event/web3.png', 'event/verse1.png', 'event/verse2.png']
    },
    blockathon: {
      title: 'Block-a-thon - Event Photos',
      photos: ['event/block.png', 'event/block1.png', 'event/verse3.png']
    },
    web3verse: {
      title: 'Web-3-verse - Event Photos',
      photos: ['event/verse.png', 'event/verse1.png', 'event/verse2.png', 'event/verse3.png']
    }
  };

  const eventPhotos = photosData[eventId];
  if (eventPhotos) {
    const photosHtml = eventPhotos.photos.map(photo => 
      `<img src="${photo}" alt="${eventPhotos.title}" style="width: 100%; margin-bottom: 20px; border-radius: 10px;">`
    ).join('');
    
    const modalContent = `
      <div class="event-detail">
        <h2>${eventPhotos.title}</h2>
        <div class="photos-gallery">
          ${photosHtml}
        </div>
      </div>
    `;
    
    const modalContentElement = document.getElementById('modalContent');
    const eventModal = document.getElementById('eventModal');
    if (modalContentElement && eventModal) {
      modalContentElement.innerHTML = modalContent;
      eventModal.style.display = 'block';
    }
  }
}

// Image modal function for gallery
function openImageModal(imageSrc, title) {
  const modalContent = `
    <div class="event-detail">
      <h2>${title}</h2>
      <img src="${imageSrc}" alt="${title}" style="width: 100%; border-radius: 15px;">
    </div>
  `;
  
  const modalContentElement = document.getElementById('modalContent');
  const eventModal = document.getElementById('eventModal');
  if (modalContentElement && eventModal) {
    modalContentElement.innerHTML = modalContent;
    eventModal.style.display = 'block';
  }
}

// Close modal when clicking outside
window.onclick = function(event) {
  const modal = document.getElementById('eventModal');
  if (event.target === modal) {
    closeEventModal();
  }
}