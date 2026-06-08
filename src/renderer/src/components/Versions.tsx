import { useState } from 'react'
import { Badge } from '@/components/ui/badge'

function Versions(): React.JSX.Element {
  const [versions] = useState(window.electron.process.versions)

  const items = [
    { label: 'Electron', value: versions.electron },
    { label: 'Chromium', value: versions.chrome },
    { label: 'Node', value: versions.node },
  ] as const

  return (
    <div className="flex flex-wrap gap-2">
      {items.map(({ label, value }) => (
        <Badge key={label} variant="outline">
          {label} v{value}
        </Badge>
      ))}
    </div>
  )
}

export default Versions
