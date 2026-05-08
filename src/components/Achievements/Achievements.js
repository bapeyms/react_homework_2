import './Achievements.css';

const AchievementsObj = [
  {
    name: "Ukrainian Cup",
    description: 
    "2-time Winners (1992, 1994). Notably, they were the first-ever winners of the Cup in independent Ukraine"
  },
  {
    name: "Ukrainian Premier League",
    description: 
    "Runners-up (1994-95, 1995-96), Bronze medalists (1992-93, 1993-94, 2005-06)"
  },
  {
    name: "European Competitions",
    description: 
    "Reached the Round of 32 in the UEFA Europa League during the 2013/14 season, delivering memorable performances against clubs like PSV Eindhoven and Lyon"
  },
  {
    name: "Soviet Top League",
    description: 
    "Bronze medalists (1974)"
  }
];

function UlAchievements(props) {
  return (
    <ul className="UlAchievements">
      {props.AchievementsObj.map ((item, index) => (
        <li key = {index} className="LiAchievements">
          <b>{item.name}:</b> {item.description}
        </li>
      ))}
    </ul>
  );
}

function Achievements() {
  return (
    <div className="Achievements">
      <h3>Key Achievements</h3>
      <UlAchievements AchievementsObj={AchievementsObj}></UlAchievements>
    </div>
  );
}

export default Achievements;
