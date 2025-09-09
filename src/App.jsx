import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import img from './assets/img.png'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <div class="container">
        <div class="profile-card fade-in">
            <div class="header-section">
                <div class="profile-image">
                    <img class="img" src={img} alt="Profile Picture" />
                </div>
                <h1 class="name">AJOM KHAN JIHAD</h1>
                <p class="title">Textile Engineering Student</p>
                <div class="contact-info">
                    <div class="contact-item">
                        <i class="fas fa-phone"></i>
                        <span>01731985690</span>
                    </div>
                    <div class="contact-item">
                        <i class="fas fa-envelope"></i>
                        <span>Jihad22214121047@diu.edu.bd</span>
                    </div>
                    <div class="contact-item">
                        <i class="fas fa-map-marker-alt"></i>
                        <span>Manikganj, Ghior, Bangladesh</span>
                    </div>
                </div>
            </div>

            <div class="main-content">
                <div class="sidebar">
                    <div class="section">
                        <h2 class="section-title">Languages</h2>
                        <ul class="languages-list">
                            <li><strong>Bangla</strong> - Native</li>
                            <li><strong>English</strong> - Fluent</li>
                            <li><strong>Urdu</strong> - Conversational</li>
                            <li><strong>Hindi</strong> - Basic</li>
                        </ul>
                    </div>

                    <div class="section">
                        <h2 class="section-title">Expertise</h2>
                        <ul class="expertise-list">
                            <li>Management Skills</li>
                            <li>Creativity</li>
                            <li>Digital Marketing</li>
                            <li>Negotiation</li>
                            <li>Critical Thinking</li>
                            <li>Leadership</li>
                        </ul>
                    </div>

                    <div class="section">
                        <h2 class="section-title">Social Media</h2>
                        <div class="social-media-links">
                            <div class="social-link">
                                <i class="fab fa-facebook"></i>
                                <a href="https://www.facebook.com/share/15YD885dUT/" target="_blank">Facebook</a>
                            </div>
                            <div class="social-link">
                                <i class="fab fa-instagram"></i>
                                <a href="https://www.instagram.com/jihadkhan786?igsh=MWFwdHBscTU0dGt1cA==" target="_blank">Instagram</a>
                            </div>
                            <div class="social-link">
                                <i class="fab fa-whatsapp"></i>
                                <a href="https://wa.me/qr/MMOWFLY6TAU6O1" target="_blank">WhatsApp</a>
                            </div>
                        </div>
                    </div>
                </div>

                <div class="content-section">
                    <div class="section">
                        <h2 class="section-title">About Me</h2>
                        <p class="about-text">
                            I am currently seeking an entry-level position in the textile and apparel industry where I can apply my knowledge of fabric manufacturing. As a dedicated student constantly learning and adapting to new technologies, I am committed to delivering high-quality textile related solutions. My academic background in Textile Engineering, combined with my diverse skill set and passion for innovation, positions me well to contribute effectively to the industry.
                        </p>
                    </div>

                    <div class="section">
                        <h2 class="section-title">Education</h2>
                        <div class="education-item">
                            <div class="degree">Bachelor of Science: Textile Engineering</div>
                            <div class="institution">Daffodil International University, Dhaka</div>
                            <div class="duration">08/2022 – Present</div>
                        </div>
                        <div class="education-item">
                            <div class="degree">HSC (Higher Secondary Certificate)</div>
                            <div class="institution">Technical School And College, Narsingdi</div>
                            <div class="duration">2019-2021</div>
                        </div>
                        <div class="education-item">
                            <div class="degree">SSC (Secondary School Certificate)</div>
                            <div class="institution">Technical School And College, Narsingdi</div>
                            <div class="duration">2016-2018</div>
                        </div>
                    </div>

                    <div class="section">
                        <h2 class="section-title">Skills Summary</h2>
                        <div class="skills-grid">
                            <div class="skill-item">Microsoft Office Suite</div>
                            <div class="skill-item">Digital Marketing</div>
                            <div class="skill-item">Basic CAD Knowledge</div>
                            <div class="skill-item">Cross-Cultural Communication</div>
                        </div>
                    </div>

                    <div class="section">
                        <h2 class="section-title">Sports & Activities</h2>
                        <div class="skills-grid">
                            <div class="skill-item">Cricket</div>
                            <div class="skill-item">Football</div>
                            <div class="skill-item">Running</div>
                            <div class="skill-item">Taekwondo</div>
                            <div class="skill-item">Heavyweight Lifting</div>
                        </div>
                    </div>

                    <div class="section">
                        <h2 class="section-title">Hobbies & Interests</h2>
                        <div class="hobbies-grid">
                            <div class="hobby-item">
                                <strong>Cultural Exchange:</strong> Communication with people from other countries and learning new cultures
                            </div>
                            <div class="hobby-item">
                                <strong>Exploration:</strong> Discovering new places and experiences
                            </div>
                            <div class="hobby-item">
                                <strong>Strategic Gaming:</strong> Team-based strategic games
                            </div>
                            <div class="hobby-item">
                                <strong>Community Engagement:</strong> Active participation in club activities and events
                            </div>
                            <div class="hobby-item">
                                <strong>Language Learning:</strong> Continuously learning new languages
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>

    </>
  )
}

export default App
