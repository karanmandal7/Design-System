import { Avatar } from './Avatar'

export default { title: 'Components/Avatar', component: Avatar, tags: ['autodocs'] }

export const WithInitials = { args: { name: 'John Doe', size: 'md' } }
export const WithImage    = { args: { src: 'https://i.pravatar.cc/150?img=3', name: 'Jane', size: 'md' } }
export const Sizes = {
  render: () => (
    <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
      <Avatar name="John Doe" size="sm" />
      <Avatar name="John Doe" size="md" />
      <Avatar name="John Doe" size="lg" />
    </div>
  )
}