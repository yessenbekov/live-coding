
import { observer } from 'mobx-react-lite'
import { useStores } from '../stores/root'
import { useState } from 'react'

export const Counter = observer(() => {
  const { counter } = useStores()
  const [step, setStep] = useState(1)

  return (
    <section>
      <h2>Counter</h2>
      <p><b>Value:</b> {counter.count}</p>
      <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
        <button onClick={() => counter.dec(step)}>-</button>
        <button onClick={() => counter.inc(step)}>+</button>
        <input
          type="number"
          value={step}
          onChange={(e) => setStep(Number(e.target.value) || 1)}
          style={{ width: 80 }}
        />
        <button onClick={() => counter.reset()}>reset</button>
      </div>
    </section>
  )
})
