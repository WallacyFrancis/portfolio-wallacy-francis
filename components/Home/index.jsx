'use client'
import { Row, Col } from 'antd'
import dynamic from 'next/dynamic'

const pageStyle = {
  marginTop: 100,
  padding: '0 20px'
}

const Home = () => {
  return (
    <Row style={pageStyle}>
      <h1>Hello, world!</h1>
    </Row>
  )
}

export default dynamic(() => Promise.resolve(Home), { ssr: false })

