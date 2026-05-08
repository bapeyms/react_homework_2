import './Info.css';

function LiInfo(props) {
  return (
    <li className="LiInfo">
      <b>{props.name}:</b> {props.value}
    </li>
  );
}
function Info() {
  return (
    <div className="Info">
      <h3>Football Club Chornomorets Odesa: At a Glance</h3>
      <ul className="UlInfo">
        <LiInfo name="Full Name" value="Football Club Chornomorets Odesa"></LiInfo>
        <LiInfo name="City" value="Odesa, Ukraine"></LiInfo>
        <LiInfo name="Founded" value="March 26, 1936"></LiInfo>
        <LiInfo name="Stadium" value="Chornomorets Stadium"></LiInfo>
        <LiInfo name="Nicknames" value="The Sailors or Moryaky"></LiInfo>
        <LiInfo name="Colors" value="Black, Blue and White"></LiInfo>
      </ul>
    </div>
  );
}

export default Info;
