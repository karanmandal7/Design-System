import { Card, CardHeader, CardBody, CardFooter } from './Card'
import { Button } from '../Button/Button'

export default { title: 'Components/Card', component: Card, tags: ['autodocs'] }

export const Default = {
  render: () => (
    <Card style={{ maxWidth: '360px' }}>
      <CardHeader title="Card Title" subtitle="A short description goes here" />
      <CardBody>
        <p style={{ fontSize: '0.875rem', color: 'var(--color-text-muted)' }}>
          This is the card body. Any content can go here.
        </p>
      </CardBody>
      <CardFooter>
        <div style={{ display: 'flex', gap: '8px', justifyContent: 'flex-end' }}>
          <Button variant="outline" size="sm">Cancel</Button>
          <Button size="sm">Save</Button>
        </div>
      </CardFooter>
    </Card>
  )
}