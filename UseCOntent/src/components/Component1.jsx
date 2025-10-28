import React,{useContext} from 'react'

const Component1 = () => {
    const counter=useContext(counterContext)
  return (
    <div>
      {counter}
    </div>
  )
}

export default Component1
