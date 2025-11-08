import React, { useId, useState } from 'react'

export function Tabs({ defaultValue, children, className }) {
const [value, setValue] = useState(defaultValue)
const id = useId()
return (
<div className={className} data-tabs-root>
{React.Children.map(children, child => React.cloneElement(child, { value, setValue, id }))}
</div>
)
}

export function TabsList({ children, className }) {
return <div className={className} role="tablist">{children}</div>
}

export function TabsTrigger({ value: myVal, value: _ignored, setValue, children, className }) {
return (
<button
role="tab"
onClick={() => setValue(myVal)}
className={className}
data-state={undefined}
>
{children}
</button>
)
}

export function TabsContent({ value: myVal, value: _ignored, children, className, id, value }) {
return (
<div role="tabpanel" hidden={value !== myVal} className={className}>
{children}
</div>
)
}