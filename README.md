# 🚀 Acropolis Blockchain Club Website

<div align="center">
  <img src="logo.png" alt="Acropolis Blockchain Club" width="200"/>
  
  [![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/HTML)
  [![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/CSS)
  [![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
  [![Blockchain](https://img.shields.io/badge/Blockchain-121D33?style=for-the-badge&logo=blockchain-dot-com&logoColor=white)](https://blockchain.com/)
</div>

## 📋 Table of Contents

- [🎯 About](#-about)
- [✨ Features](#-features)
- [🛠️ Technologies Used](#️-technologies-used)
- [🚀 Getting Started](#-getting-started)
- [📁 Project Structure](#-project-structure)
- [🎨 UI Components](#-ui-components)
- [📱 Responsive Design](#-responsive-design)
- [🎪 Events](#-events)
- [👥 Team](#-team)
- [🤝 Contributing](#-contributing)
- [📄 License](#-license)

## 🎯 About

The **Acropolis Blockchain Club Website** is the official digital platform for Acropolis Institute of Technology's premier blockchain community. This modern, responsive website serves as a hub for students interested in Web3 technologies, blockchain development, and decentralized applications.

### 🎓 Mission
Empowering students through comprehensive Web3 education, fostering innovation in blockchain technology, and building a strong community of future blockchain developers and enthusiasts.

## ✨ Features

### 🌟 Core Features
- **Modern Responsive Design** - Optimized for all devices and screen sizes
- **Interactive Navigation** - Smooth scrolling and mobile-friendly hamburger menu
- **Dynamic Hero Section** - Animated 3D blockchain cube and floating elements
- **Event Management** - Showcase past and upcoming blockchain events
- **Photo Gallery** - Visual documentation of club activities
- **Team Showcase** - Meet the passionate members driving the community
- **Contact Integration** - Easy ways to connect and join the community

### 🎨 Visual Elements
- **Gradient Animations** - Eye-catching color transitions
- **3D CSS Animations** - Interactive blockchain cube visualization
- **Floating Shapes** - Dynamic background elements
- **Smooth Transitions** - Professional hover effects and animations
- **Modern Typography** - Clean, readable font choices

## 🛠️ Technologies Used

| Technology | Purpose | Version |
|------------|---------|---------|
| **HTML5** | Structure & Semantic Markup | Latest |
| **CSS3** | Styling & Animations | Latest |
| **JavaScript** | Interactivity & Dynamic Content | ES6+ |
| **Font Awesome** | Icons & Visual Elements | 6.0+ |
| **Google Fonts** | Typography | Latest |

## 🚀 Getting Started

### Prerequisites
- Modern web browser (Chrome, Firefox, Safari, Edge)
- Basic understanding of HTML/CSS/JavaScript (for development)

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/your-username/acropolis-blockchain-club.git
   cd acropolis-blockchain-club
   ```

2. **Open the project**
   ```bash
   # Simply open index.html in your browser
   open index.html
   # OR use a local server
   python -m http.server 8000
   # OR use Live Server extension in VS Code
   ```

3. **Start developing**
   - Edit `index.html` for structure
   - Modify `styles.css` for styling
   - Update `script.js` for functionality

## 📁 Project Structure

```
blockchain/
├── 📄 index.html          # Main HTML file
├── 🎨 styles.css          # CSS styles and animations
├── ⚡ script.js           # JavaScript functionality
├── 🖼️ logo.png            # Club logo
├── 📸 images/             # Event photos and assets
│   ├── web3wave/
│   ├── blockathon/
│   └── web3verse/
├── 📚 README.md           # Project documentation
└── 📋 assets/             # Additional resources
```

## 🎨 UI Components

### 🧭 Navigation Bar
- **Responsive Design** - Collapses to hamburger menu on mobile
- **Smooth Scrolling** - Animated transitions between sections
- **Active States** - Visual feedback for current section

### 🦸 Hero Section
```html
<!-- Interactive 3D Blockchain Cube -->
<div class="blockchain-cube">
  <div class="cube-face front"></div>
  <!-- Additional faces... -->
</div>
```

### 📅 Event Cards
- **Tabbed Interface** - Switch between past and upcoming events
- **Rich Metadata** - Date, location, time, and attendance info
- **Action Buttons** - View details and photo galleries

### 🖼️ Photo Gallery
- **Modal Overlays** - Full-screen image viewing
- **Navigation Controls** - Previous/next image browsing
- **Responsive Grid** - Adaptive layout for all devices

## 📱 Responsive Design

The website is fully responsive and optimized for:

| Device Type | Breakpoint | Features |
|-------------|------------|----------|
| **Mobile** | < 768px | Hamburger menu, stacked layout |
| **Tablet** | 768px - 1024px | Adjusted grid layouts |
| **Desktop** | > 1024px | Full feature set, animations |

### 📐 CSS Grid & Flexbox
```css
.features-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 2rem;
}
```

## 🎪 Events

### 📋 Past Events
- **Web 3 Wave** (Dec 15) - 150+ attendees
- **Block-a-thon** (Nov 28) - 48-hour hackathon
- **Web-3-verse** (Oct 12) - Metaverse & NFT workshop

### 🔮 Upcoming Events
- **Blockchain Career Fair** (Mar 15) - Industry networking
- **DeFi Workshop** (Apr 22) - Decentralized finance deep-dive

## 👥 Team

Our passionate team of blockchain enthusiasts and developers:

- **President** - Leading the vision and strategy
- **Technical Lead** - Overseeing development projects
- **Event Coordinator** - Managing workshops and hackathons
- **Community Manager** - Building and engaging our network

## 🤝 Contributing

We welcome contributions from the community! Here's how you can help:

### 🐛 Bug Reports
1. Check existing issues first
2. Create detailed bug reports with screenshots
3. Include browser and device information

### 💡 Feature Requests
1. Discuss ideas in issues first
2. Provide clear use cases and benefits
3. Consider implementation complexity

### 🔧 Development
1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

### 📝 Code Style
- Use semantic HTML5 elements
- Follow BEM CSS methodology
- Write clean, commented JavaScript
- Ensure cross-browser compatibility

## 🌟 Future Enhancements

- [ ] **Backend Integration** - User registration and event management
- [ ] **Blog Section** - Blockchain news and tutorials
- [ ] **Resource Library** - Educational materials and guides
- [ ] **Member Portal** - Exclusive content for club members
- [ ] **Event Registration** - Online signup and payment processing
- [ ] **Newsletter Integration** - Email updates and announcements

## 📞 Contact & Support

- **Website**: [Visit our site](https://acropolis-blockchain-club.com)
- **Email**: blockchain@ait.edu.in
- **Discord**: [Join our server](https://discord.gg/acropolis-blockchain)
- **LinkedIn**: [Follow us](https://linkedin.com/company/acropolis-blockchain-club)
- **GitHub**: [Contribute](https://github.com/acropolis-blockchain-club)

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

<div align="center">
  <p><strong>Built with ❤️ by the Acropolis Blockchain Club Team</strong></p>
  <p><em>Empowering the next generation of blockchain innovators</em></p>
  
  [![Follow us](https://img.shields.io/badge/Follow-@AcropolisBlockchain-1DA1F2?style=for-the-badge&logo=twitter&logoColor=white)](https://twitter.com/AcropolisBlockchain)
  [![Join Discord](https://img.shields.io/badge/Join-Discord-7289DA?style=for-the-badge&logo=discord&logoColor=white)](https://discord.gg/acropolis-blockchain)
</div>