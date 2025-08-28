
import styled from 'styled-components'

export const StartGame = ({toggle}) => {
  return (
    
        <Container>
            <div>
            <img src='/images/dices.png'/>
            </div>
            <div>
            <h1 className='content'>Dice Game</h1>
            <Button onClick={toggle}>Play Now</Button>
            </div>
        </Container>
    
  )
}

const Container=styled.div`
   max-width: 1180px;
  height: 100vh;
  display: flex;
  margin: 0 auto;
  align-items: center;

  .content {
   
      font-size: 90px;
      white-space: nowrap;
    
  }
  
`;
const Button=styled.button`
   color:white;
   padding:10px 18px;
   background:black;
   border:none;
   font-size:16px;
   border-radius:5px;
   min-width:220px;
   cursor: pointer;

&:hover{
    background-color:white;
    border:1px solid black;
    color:black;
    transition:0.3s background ease-in;
}
`;
