import { useState } from "react";
import "./Team.css";

const Team = () => {
  const [selectedMember, setSelectedMember] = useState(null);

  const boardMembers = [
    {
      position: "Board Chair",
      name: "Dr. Victor Shikuku",
      image: "/images/victor_shikuku.jpg",
      currentRole:
        "Lecturer, Department of Physical Sciences, Kaimosi Friends University (KAFU)",
      education: "PhD, MSc, BSc in Chemistry (Maseno University)",
      expertise:
        "Water resource management, wastewater treatment, climate change mitigation, environmental health, low-carbon materials, food safety, and emerging contaminants.",
      focus: "Sustainable development goals and public health outcomes.",
    },
    {
      position: "Board Secretary/Executive Director",
      name: "Dr. Samuel Aguyo",
      image: "/images/samuel_aguyo.jpg", 
      currentRole: "Director and Lecturer, Kisii University",
      education:
        "PhD & MBA (Management Information Systems — University of Nairobi), BA (Socioeconomics — Lucknow University), Diploma in ICT",
      expertise:
        "ICT integration in education, curriculum design, systems analysis, internet technologies, policy support, collaborative learning, and digital inclusion.",
      notableRoles:
        "Research Manager (Konza Technopolis project), National Coordinator (Global Teenager Project)",
    },
    {
      position: "Board Treasurer",
      name: "Maria Ogoi",
      image: "/images/maria_ogoi.jpg", 
      currentRole: "Finance Officer, Mercy Corps",
      education: "Bachelor’s degree in Accounting",
      expertise:
        "Financial management, budgeting, compliance, donor fund management, financial reporting.",
      focus:
        "Transparency, accountability, and operational efficiency in development programs.",
    },
    {
      position: "Board Member",
      name: "Dr. Marilyn Apella",
      image: "/images/marilyn_apella.jpg", 
      currentRole: "Academic & Researcher",
      education:
        "PhD (Planning — Maseno University), MA (Project Planning & Management), BA (Housing & Interior Design), BA (Music with IT)",
      expertise:
        "Urban planning, interior design, inclusive spatial design, accessibility for persons with disabilities, and universal design.",
    },
    {
      position: "Board Member",
      name: "Joan Aikan",
      image: "/images/joan_aikan.jpg", 
      currentRole: "Public Administrator",
      education: "MBA, Bachelor’s in Public Administration",
      expertise:
        "Administration, finance, organizational management across private, government, and NGO sectors.",
      focus:
        "Service delivery, operational management, and sustainable development initiatives.",
    },
    {
      position: "Board Member",
      name: "James Okura",
      image: "/images/james_okura.jpg", 
      currentRole:
        "Head of ICT Department, Nyakach Technical and Vocational College",
      education: "MBA (Management of Information Systems), Bachelor’s in Computer Science",
      expertise:
        "ICT infrastructure, communication systems, digital content creation, project M&E, and digital transformation initiatives.",
    },
  ];

  const leadershipTeam = [
    {
      position: "Programs Manager",
      name: "Sheila Okeyo",
      image: "/images/sheila.jpg",
      currentRole: "Programs Manager, ACDO",
      education:
        "Master of Public Health (Maseno University — Ongoing), BA (Sociology — Moi University)",
      expertise:
        "Community development, health and education project management, infrastructure, gender inclusion, child rights advocacy, stakeholder engagement.",
    },
    {
      position: "Program Associate",
      name: "Edward Miller",
      image: "/images/miller.jpg",
      currentRole: "Program Associate",
      education: "BA (Sociology — Maseno University)",
      expertise:
        "Community development, health services, humanitarian projects, stakeholder engagement, grievance management, socio-economic data analysis, child protection, and gender-based violence prevention.",
    },
    {
      position: "Program Associate",
      name: "Christine Buuri",
      image: "/images/christine.jpg",
      currentRole: "Program Associate",
      education:
        "Master’s in Education (Early Childhood), Bachelor’s in Counselling Psychology",
      expertise:
       "Christine stands out as a compassionate and enthusiastic counseling psychologist committed to fostering profound growth and healing in her clients. With a decade of dedicated experience, her passion lies in creating memorable learning experiences within the therapeutic process, empowering individuals to gain lasting insights and develop effective coping mechanisms. Christine brings a wealth of expertise in navigating a wide spectrum of challenges, including adolescent behavioral issues, family dynamics, depression, various disorders, anxiety, trauma, substance abuse, stress management, the impact of stigma and social pressures, grief and loss, and addiction recovery. Her warm and engaging approach creates a safe and supportive space for clients to explore their experiences and embark on a journey of positive change."
    },
  ];

  return (
    <section id="team" className="team section">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Our Team</h2>
          <p className="section-subtitle">
            Meet the dedicated professionals working to make a difference in West Kenya communities.
          </p>
        </div>

        {/* Board Members Section */}
        <div className="team-section-title-wrapper">
          <h3 className="team-section-title">Board Members</h3>
        </div>
        <div className="team-grid">
          {boardMembers.map((member, index) => (
            <div key={index} className="team-card">
              <div className="team-avatar">
                {member.image ? (
                  <img src={member.image} alt={member.name} className="team-member-photo" />
                ) : (
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="40"
                    height="40"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="team-avatar-icon"
                  >
                    <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"></path>
                    <circle cx="12" cy="7" r="4"></circle>
                  </svg>
                )}
              </div>
              <h4 className="team-name">{member.name}</h4>
              <p className="team-position">{member.position}</p>
              <div className="team-divider"></div>
              <button
                className="view-details-btn"
                onClick={() => setSelectedMember(member)}
              >
                Expertise Profile
              </button>
            </div>
          ))}
        </div>

        {/* Leadership Team Section */}
        <div className="team-section-title-wrapper">
          <h3 className="team-section-title">Management Team</h3>
        </div>
        <div className="team-grid">
          {leadershipTeam.map((member, index) => (
            <div key={index} className="team-card">
              <div className="team-avatar">
                {/* FIX: Removed extra curly braces around the comment to resolve the SyntaxError. */}
                {member.image ? (
                  <img src={member.image} alt={member.name} className="team-member-photo" />
                ) : (
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="40"
                    height="40"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="team-avatar-icon"
                  >
                    <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"></path>
                    <circle cx="12" cy="7" r="4"></circle>
                  </svg>
                )}
              </div>
              <h4 className="team-name">{member.name}</h4>
              <p className="team-position">{member.position}</p>
              <div className="team-divider"></div>
              <button
                className="view-details-btn"
                onClick={() => setSelectedMember(member)}
              >
                Expertise Profile
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Modal */}
      {selectedMember && (
        <div className="modal-overlay" onClick={() => setSelectedMember(null)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <button
              className="modal-close"
              onClick={() => setSelectedMember(null)}
            >
              ✕
            </button>
            <h4>{selectedMember.name}</h4>
            <p className="modal-position">{selectedMember.position}</p>
            <p>
              <strong>Current Role:</strong> {selectedMember.currentRole}
            </p>
            <p>
              <strong>Education:</strong> {selectedMember.education}
            </p>
            <p>
              <strong>Expertise:</strong> {selectedMember.expertise}
            </p>
            {selectedMember.focus && (
              <p>
                <strong>Focus:</strong> {selectedMember.focus}
              </p>
            )}
            {selectedMember.notableRoles && (
              <p>
                <strong>Notable Roles:</strong> {selectedMember.notableRoles}
              </p>
            )}
          </div>
        </div>
      )}
    </section>
  );
};

export default Team;