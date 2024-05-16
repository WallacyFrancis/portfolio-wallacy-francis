'use client'
import { Row, Col } from 'antd'
import dynamic from 'next/dynamic'

import { useGlobal } from '@/context/global'

import { Card } from '../Card'
import { Presentation } from '../Presentation'
import { Skills } from '../Skills'

const pageStyle = {
  marginTop: 100,
  padding: '0 20px',
  height: 'calc(100vh - 100px)'
}

const Home = () => {
  const { activePage } = useGlobal()

  return (
    <Row style={pageStyle} align='middle'>

      {activePage === 'home' && (
        <Col xs={24}>
          <Card>
            <Presentation />
          </Card>
        </Col>
      )}

      {activePage === 'skill' && (
        <Col xs={24}>
          <Skills />
        </Col>
      )}
    </Row>
  )
}

export default dynamic(() => Promise.resolve(Home), { ssr: false })

