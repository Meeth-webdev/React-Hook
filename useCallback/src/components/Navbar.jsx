import React, { memo } from 'react'
import { useMemo } from 'react'

const Navbar = ({adjective,getAdjective}) => {


  return (
    <div>
        I am a {adjective} navbar
    </div>
  )
}

export default memo (Navbar)