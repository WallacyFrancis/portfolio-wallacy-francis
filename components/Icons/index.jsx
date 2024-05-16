'use client'
import { 
  Palette, House, Lightning, Briefcase, Presentation, Scroll,
} from "phosphor-react"

export const IconPalette = ({ size, margin, color, weight }) => (
  <Palette size={size} weight={weight || 'thin'} style={{ margin: `${margin}` }} color={color} />
)

export const IconHouse = ({ size, margin, color, weight }) => (
  <House size={size} weight={weight || 'thin'} style={{ margin: `${margin}` }} color={color} />
)

export const IconLightning = ({ size, margin, color, weight }) => (
  <Lightning size={size} weight={weight || 'thin'} style={{ margin: `${margin}` }} color={color} />
)

export const IconBriefcase = ({ size, margin, color, weight }) => (
  <Briefcase size={size} weight={weight || 'thin'} style={{ margin: `${margin}` }} color={color} />
)

export const IconPresentation = ({ size, margin, color, weight }) => (
  <Presentation size={size} weight={weight || 'thin'} style={{ margin: `${margin}` }} color={color} />
)

export const IconScroll = ({ size, margin, color, weight }) => (
  <Scroll size={size} weight={weight || 'thin'} style={{ margin: `${margin}` }} color={color} />
)
