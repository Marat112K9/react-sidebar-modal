import React, { useContext } from "react";
import { AppContext } from "./context";

const Home = () => {
  const { openModal, openSideBar } = useContext(AppContext);

  return (
    <main>
      <button onClick={openSideBar}>open sidebar</button>
      <button onClick={openModal}>open modal</button>
    </main>
  );
};

export default Home;
