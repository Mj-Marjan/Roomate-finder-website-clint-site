import React from "react";
import Slider from "../Components/Slider/Slider";
import Feature from "../Components/FeaturedRoommate/Feature";
import Benifit from "../Components/Benifits/Benifit";
// import TeamData from '../Components/Team/TeamData';
import TeamSlider from "../Components/Team/TeamSlider";
import ContactDetails from "./ContactDetails";

const Home = () => {
  return (
    <div className="mb-15 ">
      <Slider></Slider>
      <Feature></Feature>
      <TeamSlider></TeamSlider>
      <Benifit></Benifit>
      <ContactDetails></ContactDetails>
    </div>
  );
};

export default Home;
