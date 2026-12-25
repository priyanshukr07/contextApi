import React, { useContext } from 'react'
import MessageContext from './context/MessageContext'

const C = () => {
   const data =  useContext(MessageContext)
   console.log(data)
  return (
    <h1>This is C component and Message form best king of the universe is :{data}</h1>
  )
}

export default C
