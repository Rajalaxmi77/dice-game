
import styled from "styled-components"


export const RoleDice = ({setCurrentDice,currentDice}) => {
  
  const generateRandomNumber=(min,max)=>{
    return Math.floor(Math.random()*(max-min)+min);
  };

  const roleDice=()=>{
    const randomNumber=generateRandomNumber(1,7);

    setCurrentDice((prev)=>randomNumber);
  };

  return <DiceContainer>
    <div className="dice" onClick={roleDice}>
    <img src={`/images/dice/dice_${currentDice}.png`} alt="dice 1" />

    </div>
    <p>Click on Dice to Roll</p>
    </DiceContainer>
}

const DiceContainer=styled.div`
margin-top:48px;
display:flex;
justify-content:center;
align-items:center;

.dice{
  cursor: pointer;
}

p{
  font-size:24px;
}
`;
