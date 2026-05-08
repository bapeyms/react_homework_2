import './Members.css';

const MembersObj = [
  "Oleksandr Babych", 
  "Serhiy Polyanskyi",
  "Artem Kasianenko",
  "Ihor Kasyanenko",
  "Hryhoriy Kondratenko",
  "Artur Rudko",
  "Chibuike Nwoke",
  "Bohdan Butko"
];

function UlMembers(props) {
  return (
    <ul className="UlMmebers">
      {props.MembersObj.map ((item, index) => (
        <li key={index} className="LiMembers">
          {item}
        </li>
      ))}
    </ul>
  );
}

function Members() {
  return (
    <div className="Members">
      <h3>Members</h3>
      <UlMembers MembersObj={MembersObj}></UlMembers>
    </div>
  );
}

export default Members;
