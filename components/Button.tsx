
type ButtonProps = {
  isPressed: boolean
  setIsPressed: React.Dispatch<React.SetStateAction<boolean>>
  onStart: () => void
  children: React.ReactNode
}

export function Button({ isPressed, setIsPressed, onStart, children} : ButtonProps) {
  return (
    <button
    className={`button ${isPressed ? "isStart" : ""}`}
    onClick={() => {
      setIsPressed(true)

      setTimeout(() => {
        onStart()
         setIsPressed(false) 
      }, 1000)
    }}
    >{children}</button>
  )
}