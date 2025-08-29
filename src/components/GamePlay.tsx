import { useState } from "react"
import { NumberSelector } from "./NumberSelector"
import { RoleDice } from "./RoleDice"

import { TotalScore } from "./TotalScore"
import styled from "styled-components"

export const GamePlay = () => {
  const [selectedNumber,setSelectedNumber]=useState();
  const [currentDice,setCurrentDice]=useState(1);

  return (
    <MainContainer>
        <div className="top_section">
        <TotalScore/>
        <NumberSelector 
        selectedNumber={setSelectedNumber}
        setSelectedNumber={setSelectedNumber}
        />
        </div>
       <RoleDice currentDice={currentDice} setCurrentDice={setCurrentDice}/>
    </MainContainer>
  )
}

const MainContainer = styled.main`
  padding-top: 70px;
  .top_section {
    display: flex;
    justify-content: space-around;
    align-items: end;
  }
  `;
