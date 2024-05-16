import { Row, Col } from 'antd'

import { Card } from '../Card'
import { 
  React, Next, Python, JavaScript, HTML, CSS, Docker, Node, MySql
} from '../Icons/svg'

export const Skills = () => {
  return (
    <Row gutter={[20, 20]}>
      <Col xs={6}>
        <Card>
          <React />
        </Card>
      </Col>

      <Col xs={6}>
        <Card>
          <Next />
        </Card>
      </Col>

      <Col xs={6}>
        <Card>
          <Python />
        </Card>
      </Col>

      <Col xs={6}>
        <Card>
          <JavaScript />
        </Card>
      </Col>

      <Col xs={6}>
        <Card>
          <HTML />
        </Card>
      </Col>

      <Col xs={6}>
        <Card>
          <HTML />
        </Card>
      </Col>

      <Col xs={6}>
        <Card>
          <CSS />
        </Card>
      </Col>

      <Col xs={6}>
        <Card>
          <Docker />
        </Card>
      </Col>

      <Col xs={6}>
        <Card>
          <Node />
        </Card>
      </Col>

      <Col xs={6}>
        <Card>
          <MySql />
        </Card>
      </Col>

      {/* <Col xs={6}>
        <Card>
          <MongoDb />
        </Card>
      </Col> */}
    </Row>
  )
}