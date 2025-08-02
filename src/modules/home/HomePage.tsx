import React from "react";
import ScrollNavigator from "./components/ScrollNavigator";
import TopNavbar from "./components/TopNavbar";

const HomePage: React.FC = () => {
  return (
    <div className="bg-yellow-500 min-h-screen ">
      <TopNavbar />
      <div className="px-6 mt-2 my-auto">
        <ScrollNavigator />
      </div>
    </div>
  );
};
export default HomePage;
