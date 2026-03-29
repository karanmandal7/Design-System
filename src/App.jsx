import { useState } from 'react'
import { Button } from './components/Button'
import { Input } from './components/Input'
import { Badge } from './components/Badge'
import { Card, CardHeader, CardBody, CardFooter } from './components/Card'
import { Avatar } from './components/Avatar'
import { Spinner } from './components/Spinner'
import { Modal } from './components/Modal'

function Section({ title, children }) {
  return (
    <div style={{ marginBottom: '3rem' }}>
      <h2 style={{
        fontSize: '0.75rem',
        fontWeight: '600',
        letterSpacing: '0.08em',
        textTransform: 'uppercase',
        color: 'var(--color-text-muted)',
        marginBottom: '1rem',
        paddingBottom: '0.5rem',
        borderBottom: '1px solid var(--color-border)'
      }}>
        {title}
      </h2>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', alignItems: 'center' }}>
        {children}
      </div>
    </div>
  )
}

export default function App() {
  const [dark, setDark] = useState(false)
  const [modalOpen, setModalOpen] = useState(false)

  return (
    <div className={dark ? 'dark' : ''} style={{ minHeight: '100vh', background: 'var(--color-bg)' }}>
      <div style={{ maxWidth: '860px', margin: '0 auto', padding: '3rem 2rem' }}>

        {/* Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '3rem' }}>
          <div>
            <h1 style={{ fontSize: '1.5rem', fontWeight: '700', color: 'var(--color-text)' }}>
              My Design System
            </h1>
            <p style={{ color: 'var(--color-text-muted)', fontSize: '0.875rem', marginTop: '4px' }}>
              A React component library built from scratch
            </p>
          </div>
          <Button variant="outline" onClick={() => setDark(d => !d)}>
            {dark ? 'Light mode' : 'Dark mode'}
          </Button>
        </div>

        {/* Buttons */}
        <Section title="Button — variants">
          <Button variant="primary">Primary</Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="danger">Danger</Button>
          <Button variant="ghost">Ghost</Button>
          <Button variant="outline">Outline</Button>
        </Section>

        <Section title="Button — sizes">
          <Button size="sm">Small</Button>
          <Button size="md">Medium</Button>
          <Button size="lg">Large</Button>
        </Section>

        <Section title="Button — states">
          <Button loading>Saving...</Button>
          <Button disabled>Disabled</Button>
        </Section>

        {/* Badges */}
        <Section title="Badge">
          <Badge variant="default">Default</Badge>
          <Badge variant="primary">Primary</Badge>
          <Badge variant="success" dot>Active</Badge>
          <Badge variant="warning" dot>Pending</Badge>
          <Badge variant="danger" dot>Failed</Badge>
        </Section>

        {/* Inputs */}
        <Section title="Input">
          <div style={{ width: '100%', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
            <Input label="Email" placeholder="you@example.com" />
            <Input label="Username" placeholder="johndoe" helper="Must be 3–20 characters" />
            <Input label="Password" placeholder="••••••••" error="Password is required" />
            <Input label="Disabled" placeholder="Can't touch this" disabled />
          </div>
        </Section>

        {/* Avatars */}
        <Section title="Avatar">
          <Avatar name="John Doe" size="sm" />
          <Avatar name="John Doe" size="md" />
          <Avatar name="John Doe" size="lg" />
          <Avatar src="https://i.pravatar.cc/150?img=5" name="Jane" size="md" />
          <Avatar src="https://i.pravatar.cc/150?img=8" name="Alex" size="lg" />
        </Section>

        {/* Spinners */}
        <Section title="Spinner">
          <Spinner size="sm" />
          <Spinner size="md" />
          <Spinner size="lg" />
        </Section>

        {/* Card */}
        <Section title="Card">
          <Card style={{ width: '320px' }}>
            <CardHeader title="Account settings" subtitle="Manage your profile and preferences" />
            <CardBody>
              <Input label="Display name" placeholder="John Doe" />
            </CardBody>
            <CardFooter>
              <div style={{ display: 'flex', gap: '8px', justifyContent: 'flex-end' }}>
                <Button variant="outline" size="sm">Cancel</Button>
                <Button size="sm">Save changes</Button>
              </div>
            </CardFooter>
          </Card>
        </Section>

        {/* Modal */}
        <Section title="Modal">
          <Button onClick={() => setModalOpen(true)}>Open Modal</Button>
          <Modal
            open={modalOpen}
            onClose={() => setModalOpen(false)}
            title="Delete account"
            footer={
              <>
                <Button variant="outline" onClick={() => setModalOpen(false)}>Cancel</Button>
                <Button variant="danger" onClick={() => setModalOpen(false)}>Yes, delete</Button>
              </>
            }
          >
            <p style={{ color: 'var(--color-text-muted)', fontSize: '0.875rem', lineHeight: '1.6' }}>
              Are you sure you want to delete your account? All of your data will
              be permanently removed. This action cannot be undone.
            </p>
          </Modal>
        </Section>

      </div>
    </div>
  )
}