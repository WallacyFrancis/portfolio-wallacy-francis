'use client'
import { useState } from 'react'
import { Button, Popover, Row, Col, Tooltip } from 'antd'
import dynamic from 'next/dynamic'

import { IconPalette, IconHouse, IconLightning, IconBriefcase, IconPresentation, IconScroll } from '@/components/Icons'
import { themes } from '@/styles/configThemes'

import { Container, ContentPopover, ButtonTheme } from './styles'

const Header = ({ toggleTheme }) => {

  const popoverBody = (
    <ContentPopover>
      <Row justify="space-between" gutter={[10, 10]}>
        {themes.map((theme, i) => (
          <Col key={i}>
            <ButtonTheme 
              name={theme.name}
              onClick={toggleTheme}
              color={theme.primary}
            />
          </Col>
        ))}
      </Row>
    </ContentPopover>
  )

  return (
    <Container>
      <Row>
        <Col xs={20}>
          <Row gutter={[20, 0]}>
            <Col>
              <Tooltip
                title="Home"
                placement='bottom'
              >
                <Button 
                  type='primary' 
                  shape='circle' 
                  icon={<IconHouse size={20}  weight='duotone' />} 
                />
              </Tooltip>
            </Col>

            <Col>
              <Tooltip
                title="Skills"
                placement='bottom'
              >
                <Button 
                  type='primary' 
                  shape='circle' 
                  icon={<IconLightning size={20}  weight='duotone' />} 
                />
              </Tooltip>
            </Col>

            <Col>
              <Tooltip
                title="Trabalho"
                placement='bottom'
              >
                <Button 
                  type='primary' 
                  shape='circle' 
                  icon={<IconBriefcase size={20}  weight='duotone' />} 
                />
              </Tooltip>
            </Col>

            <Col>
              <Tooltip
                title="Projetos"
                placement='bottom'
              >
                <Button 
                  type='primary' 
                  shape='circle' 
                  icon={<IconPresentation size={20}  weight='duotone' />} 
                />
              </Tooltip>
            </Col>
          </Row>
        </Col>
        <Col xs={4} align="end">
          <Popover 
            content={popoverBody} 
            trigger='click'
            placement='left'
          >
            <Tooltip
              title="Temas"
              placement='bottom'
            >
              <Button 
                type='primary' 
                shape='circle' 
                icon={<IconPalette size={20}  weight='duotone' />} 
              />
            </Tooltip>
          </Popover>
        </Col>
      </Row>
    </Container>
  )
}

export default dynamic(() => Promise.resolve(Header), { ssr: false })