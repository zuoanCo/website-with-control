import React from 'react';
import avatar1 from '../../assets/images/user_avatar_1.png';
import avatar2 from '../../assets/images/user_avatar_2.png';

const Team = () => {
  const team = [
    { name: "Eleanor Pena", role: "CEO & Founder", avatar: avatar1 },
    { name: "Ralph Edwards", role: "CTO", avatar: avatar2 },
    { name: "Jane Cooper", role: "Head of Design", avatar: avatar1 },
    { name: "Cameron Williamson", role: "Lead Developer", avatar: avatar2 }
  ];

  return (
    <section className="team-section">
      <div className="container">
        <h2 className="section-title text-center">Meet Our Team</h2>
        <div className="team-grid">
          {team.map((member, i) => (
            <div key={i} className="team-card">
              <img src={member.avatar} alt={member.name} className="team-avatar" />
              <h4 className="team-name">{member.name}</h4>
              <p className="team-role">{member.role}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Team;
