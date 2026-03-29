import { Badge } from './Badge'

export default { title: 'Components/Badge', component: Badge, tags: ['autodocs'] }

export const Default = { args: { children: 'Default' } }
export const Primary = { args: { children: 'New',     variant: 'primary' } }
export const Success = { args: { children: 'Active',  variant: 'success', dot: true } }
export const Warning = { args: { children: 'Pending', variant: 'warning', dot: true } }
export const Danger  = { args: { children: 'Failed',  variant: 'danger',  dot: true } }

export const AllVariants = {
  render: () => (
    <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
      {['default','primary','success','warning','danger'].map(v => (
        <Badge key={v} variant={v} dot>{v}</Badge>
      ))}
    </div>
  )
}