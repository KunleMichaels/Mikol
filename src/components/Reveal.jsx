import useReveal from '../useReveal'

// Wraps children in a scroll-triggered fade-up.
export default function Reveal({ as: Tag = 'div', className = '', children, ...rest }) {
  const [ref, visible] = useReveal()
  return (
    <Tag ref={ref} className={`reveal${visible ? ' in' : ''} ${className}`.trim()} {...rest}>
      {children}
    </Tag>
  )
}
