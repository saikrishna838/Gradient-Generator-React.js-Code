// GradientGenerator/styledComponents.js
import styled from 'styled-components'

export const GradientContainer = styled.div`
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  background-image: linear-gradient(${props => props.gradient});
  color: #ffffff;
  font-family: 'Roboto';
  padding: 20px;
`

export const Heading = styled.h1`
  font-size: 28px;
  margin-bottom: 20px;
  text-align: center;
`

export const Paragraph = styled.p`
  font-size: 18px;
  margin-bottom: 10px;
  text-align: center;
`

export const DirectionList = styled.ul`
  display: flex;
  justify-content: center;
  flex-wrap: wrap;
  padding: 0;
  margin-bottom: 20px;
`

export const ColorPickerContainer = styled.div`
  display: flex;
  gap: 20px;
  justify-content: center;
  align-items: center;
  margin-bottom: 20px;
`

export const ColorLabel = styled.p`
  font-size: 14px;
  margin-bottom: 5px;
  text-align: center;
`

export const ColorInput = styled.input`
  cursor: pointer;
  width: 60px;
  height: 40px;
  border: none;
  background: transparent;
`

export const GenerateButton = styled.button`
  background-color: #00c9b7;
  color: #ffffff;
  padding: 10px 20px;
  font-size: 16px;
  border: none;
  cursor: pointer;
  border-radius: 5px;
`
