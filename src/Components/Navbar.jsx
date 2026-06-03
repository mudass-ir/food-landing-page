import React, { useState } from 'react';
import logo from "../assets/Logo.svg";
import { FaShoppingCart } from "react-icons/fa";
import { Link } from "react-scroll";
import { RxHamburgerMenu } from "react-icons/rx";

import Box from '@mui/material/Box';
import Drawer from '@mui/material/Drawer';
import List from '@mui/material/List';
import Divider from '@mui/material/Divider';
import ListItem from '@mui/material/ListItem';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemText from '@mui/material/ListItemText';
import ListItemIcon from '@mui/material/ListItemIcon';

import HomeIcon from '@mui/icons-material/Home';
import InfoIcon from '@mui/icons-material/Info';
import CommentRounded from '@mui/icons-material/CommentRounded';
import PhoneRounded from '@mui/icons-material/PhoneRounded';
import ShoppingCartRoundedIcon from '@mui/icons-material/ShoppingCartRounded';

const Navbar = () => {
  let [openMenu, setOpenMenu] = useState(false)

  let menuOption = [
    {
      text: "Home",
      icon: <HomeIcon />

    },
    {
      text: "About",
      icon: <InfoIcon />

    },
    {
      text: "Testimonials",
      icon: <CommentRounded />

    },
    {
      text: "Contact",
      icon: <PhoneRounded />

    },
    {
      text: "Cart",
      icon: <ShoppingCartRoundedIcon />
    }
  ]

  return (
    <nav>
      <div className='nav-logo-container'>
        <img src={logo} alt="" />
      </div>

      <div className="nav-links-container">
        <Link to="home" smooth={true} duration={1000}>Home</Link>
        <Link to="about" smooth={true} duration={1000}>About</Link>
        <Link to="testimonial" smooth={true} duration={1000}>Testimonials</Link>
        <Link to="contact" smooth={true} duration={1000}>Contact</Link>
        <Link> <FaShoppingCart className='cart' /></Link>
        <button className="primary-button">Booking Now</button>
      </div>

      <div className="3dot">
        <RxHamburgerMenu onClick={() => setOpenMenu(true)} />

      </div>

      <Drawer open={openMenu} onClose={() => setOpenMenu(false)} anchor='right'>


        <Box width={250} role="presentation" onClick={() => setOpenMenu(false)} onKeyDown={() => setOpenMenu(false)}  >
          <List>
            {menuOption.map(item => {
              return <List to={item.link} smooth={true} duration={1000}>
                <ListItem>
                  <ListItemButton>
                    <ListItemIcon>{item.icon}</ListItemIcon>
                    <ListItemText>{item.text}</ListItemText>
                  </ListItemButton>
                </ListItem>

              </List>
            })}
          </List>

        </Box>
            <Divider/>
      </Drawer>

    </nav>
  )
}

export default Navbar
