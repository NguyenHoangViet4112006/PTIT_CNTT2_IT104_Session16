import React from "react";
import SubjectList from "./components/SubjectList";
import LoginStatus from "./components/LoginStatus";
import Exercise03 from "./components/Exercise03";
import Exercise04 from "./components/Exercise04";
import Exercise05 from "./components/Exercise05";
import Exercise06 from "./components/Exercise06";
import Shop from "./components/Shop";


export default class App extends React.Component<object, State> {
  render() {
    return (
      <div>
        <SubjectList />
        <LoginStatus />
        <Exercise03/>
        <Exercise04/>
        <Exercise05/>
        <Exercise06/>
        <Shop/>
      </div>
    );
  }
}