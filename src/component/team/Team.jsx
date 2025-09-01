import React from "react";
import "./Team.css";

const teamMembers = [
  {
    name: "ANDREY NAZAROV",
    position: "General Director of the Studio, Co-founder",
    email: "a.nazarov@togyteak.ru",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQBvqzyx_zoi6q2c0Gd1XnE7wysD9PGOLe3-A&s"
  },
  {
    name: "ANDREY FEDOTOV",
    position: "Studio Development Director, Co-founder",
    email: "a.f@togyteak.ru",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQBvqzyx_zoi6q2c0Gd1XnE7wysD9PGOLe3-A&s"
  },
  {
    name: "DMITRY TIKHOMIROV",
    position: "General Director of the factory",
    email: "d.tikhomirov@togyteak.ru",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQBvqzyx_zoi6q2c0Gd1XnE7wysD9PGOLe3-A&s"
  },
  {
    name: "MIKHAIL MAKARYCHEV",
    position: "Technical Director of the factory",
    email: "m.makarychev@togyteak.ru",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQBvqzyx_zoi6q2c0Gd1XnE7wysD9PGOLe3-A&s"
  },
  {
    name: "IRINA MASLENKOVA",
    position: "Chief Financial Officer (CFO)",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQBvqzyx_zoi6q2c0Gd1XnE7wysD9PGOLe3-A&s"
  },
  {
    name: "TIMUR EVKO",
    position: "Head of the technological department of the factory",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQBvqzyx_zoi6q2c0Gd1XnE7wysD9PGOLe3-A&s"
  },
  {
    name: "DENIS SAPRONOV",
    position: "Leading designer",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQBvqzyx_zoi6q2c0Gd1XnE7wysD9PGOLe3-A&s"
  },
  {
    name: "NATALIA GOLYSHKOVA",
    position: "Project Manager",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQBvqzyx_zoi6q2c0Gd1XnE7wysD9PGOLe3-A&s"
  }
];

const Team = () => {
  return (
    <section className="team-section">
      <h2 className="team-title">TEAM</h2>
      <div className="team-grid">
        {teamMembers.map((member, index) => (
          <div className="team-card" key={index}>
            <img src={member.img} alt={member.name} className="team-image" />
            <h3 className="team-name">{member.name}</h3>
            <p className="team-position">{member.position}</p>
            {member.email && <p className="team-email">{member.email}</p>}
          </div>
        ))}
      </div>
    </section>
  );
};

export default Team;
