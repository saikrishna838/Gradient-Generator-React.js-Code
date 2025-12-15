// GradientDirectionItem/index.js
import {DirectionItem, DirectionButton} from './styledComponents'

const GradientDirectionItem = props => {
  const {directionDetails, isActive, onClickDirection} = props
  const {value, displayText} = directionDetails

  const onClick = () => {
    onClickDirection(value)
  }

  return (
    <DirectionItem>
      <DirectionButton
        type="button"
        onClick={onClick}
        isActive={isActive}
      >
        {displayText}
      </DirectionButton>
    </DirectionItem>
  )
}

export default GradientDirectionItem
