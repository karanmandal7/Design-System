import { useState } from 'react'
import { Modal } from './Modal'
import { Button } from '../Button/Button'

export default { title: 'Components/Modal', component: Modal, tags: ['autodocs'] }

export const Default = {
  render: () => {
    const [open, setOpen] = useState(false)
    return (
      <>
        <Button onClick={() => setOpen(true)}>Open Modal</Button>
        <Modal
          open={open}
          onClose={() => setOpen(false)}
          title="Confirm action"
          footer={
            <>
              <Button variant="outline" onClick={() => setOpen(false)}>Cancel</Button>
              <Button variant="danger"  onClick={() => setOpen(false)}>Delete</Button>
            </>
          }
        >
          <p style={{ color: 'var(--color-text-muted)', fontSize: '0.875rem' }}>
            Are you sure you want to delete this item? This action cannot be undone.
          </p>
        </Modal>
      </>
    )
  }
}