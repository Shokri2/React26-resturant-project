import "./Hero.css";
import image1 from "../../assets/image1.webp";
function Hero() {
  return (
    <>
      <div className="container">
        <img src={image1} alt="Grilled steak" />
        <div className="write">
          <h1>SteakHouse</h1>
          <p>
            At SteakHouse every cut tells a story of fire, passion, and
            perfection <br />
            where premium quality meets the art of grillin
          </p>
        </div>
      </div>
    </>
  );
}
export default Hero;
