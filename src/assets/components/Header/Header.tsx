import {
  Avatar,
  Dropdown,
  DropdownDivider,
  DropdownHeader,
  DropdownItem,
  Navbar,
  NavbarBrand,
  NavbarCollapse,
  NavbarLink,
  NavbarToggle,
} from 'flowbite-react';
import React from 'react';

function Header() {
  return (
    <Navbar fluid rounded>
      <NavbarBrand href='/'>
        <img
          src='/assets/images/logo.jpeg'
          className='mr-3 h-6 sm:h-9 rounded'
          alt='Flowbite React Logo'
        />
        <span className='text-primary-500 self-center whitespace-nowrap text-xl font-semibold dark:text-white'>
          ANB Videos
        </span>
      </NavbarBrand>
      <div className='flex md:order-2'>
        <Dropdown
          arrowIcon={false}
          inline
          label={
            <Avatar
              alt='User settings'
              img='https://flowbite.com/docs/images/people/profile-picture-5.jpg'
              rounded
            />
          }
        >
          <DropdownHeader>
            <span className='block text-sm'>Olyv ram</span>
            <span className='block truncate text-sm font-medium'>
              olyvram@anb.com
            </span>
          </DropdownHeader>
          <DropdownItem>Dashboard</DropdownItem>
          <DropdownItem>Settings</DropdownItem>
          <DropdownItem>Earnings</DropdownItem>
          <DropdownDivider />
          <DropdownItem>Sign out</DropdownItem>
          <NavbarToggle />
        </Dropdown>
      </div>
      <NavbarCollapse>
        <NavbarLink href='#' active>
          Acceuil
        </NavbarLink>
        <NavbarLink href='#'>A propos</NavbarLink>
        <NavbarLink href='#'>Services</NavbarLink>
        <NavbarLink href='#'>Tarif</NavbarLink>
        <NavbarLink href='#'>Contact</NavbarLink>
      </NavbarCollapse>
    </Navbar>
  );
}

export default Header;
