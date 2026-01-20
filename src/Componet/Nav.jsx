

import React from 'react'
import {Navbar, NavbarBrand, NavbarContent, NavbarItem, Link, Button} from "@heroui/react";

function Nav() {



  return (
    <>

    <Navbar isBlurred={false} className='bg-transparent'>
    <NavbarBrand>
        <img src="/logo1.svg" alt="" />
    </NavbarBrand>

    <NavbarContent justify='end'>
    <NavbarItem> <Button  className=' bg-transparent rounded-2xl border-2 border-[#772AB3] text-[#772AB3]' > Contact</Button> </NavbarItem>
    </NavbarContent>

    </Navbar>

    </>
  )
}

export default Nav