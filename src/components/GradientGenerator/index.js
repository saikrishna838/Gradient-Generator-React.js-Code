// GradientGenerator/index.js
import {useState} from 'react'
import GradientDirectionItem from '../GradientDirectionItem'
import {
  GradientContainer,
  Heading,
  Paragraph,
  DirectionList,
  ColorPickerContainer,
  ColorLabel,
  ColorInput,
  GenerateButton,
} from './styledComponents'

const gradientDirectionsList = [
  {directionId: 'TOP', value: 'top', displayText: 'Top'},
  {directionId: 'BOTTOM', value: 'bottom', displayText: 'Bottom'},
  {directionId: 'RIGHT', value: 'right', displayText: 'Right'},
  {directionId: 'LEFT', value: 'left', displayText: 'Left'},
]

const GradientGenerator = () => {
  const [activeDirection, setActiveDirection] = useState('top')
  const [color1, setColor1] = useState('#8ae323')
  const [color2, setColor2] = useState('#014f7b')
  const [gradientValue, setGradientValue] = useState({
    direction: 'top',
    from: '#8ae323',
    to: '#014f7b',
  })

  const onClickDirection = direction => {
    setActiveDirection(direction)
  }

  const onClickGenerate = () => {
    setGradientValue({
      direction: activeDirection,
      from: color1,
      to: color2,
    })
  }

  return (
    <GradientContainer
      data-testid="gradientGenerator"
      gradient={`to ${gradientValue.direction}, ${gradientValue.from}, ${gradientValue.to}`}
    >
      <Heading>Generate a CSS Color Gradient</Heading>
      <Paragraph>Choose Direction</Paragraph>
      <DirectionList>
        {gradientDirectionsList.map(each => (
          <GradientDirectionItem
            key={each.directionId}
            directionDetails={each}
            isActive={each.value === activeDirection}
            onClickDirection={onClickDirection}
          />
        ))}
      </DirectionList>

      <Paragraph>Pick the Colors</Paragraph>
      <ColorPickerContainer>
        <div>
          <ColorLabel>{color1}</ColorLabel>
          <ColorInput
            type="color"
            value={color1}
            onChange={e => setColor1(e.target.value)}
          />
        </div>
        <div>
          <ColorLabel>{color2}</ColorLabel>
          <ColorInput
            type="color"
            value={color2}
            onChange={e => setColor2(e.target.value)}
          />
        </div>
      </ColorPickerContainer>

      <GenerateButton type="button" onClick={onClickGenerate}>
        Generate
      </GenerateButton>
    </GradientContainer>
  )
}

export default GradientGenerator
