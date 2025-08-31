import React from 'react'
import backgroundimg from '../assets/login.jpg';
import styled from 'styled-components';

const Backgroundimage = () => {
  return (
    <Container>
    <img src={backgroundimg} alt='backgrond' />
    </Container>
  )
}

export default Backgroundimage


const Container =styled.div`
 height:100vh;
 width:100vw;
 img{
  height:100vh;
  width:100vw;
 }


`;