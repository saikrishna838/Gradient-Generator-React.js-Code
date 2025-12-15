// GradientDirectionItem/styledComponents.js
import styled from 'styled-components'

export const DirectionItem = styled.li`
  margin: 8px;
  list-style-type: none;
`

export const DirectionButton = styled.button`
  background-color: #ffffff;
  border: none;
  padding: 8px 16px;
  cursor: pointer;
  opacity: ${props => (props.isActive ? 1 : 0.5)};
  font-weight: bold;
  border-radius: 5px;
`
