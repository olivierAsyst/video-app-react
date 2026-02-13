import React, { useEffect, useState } from 'react';
import VideoFormModal from '../VideoFormModal/VideoFormModal';
import { Button } from 'flowbite-react';

function Container() {
  const [displayModal, setDisplayModal] = useState<boolean>(false);

  const showDisplayModal = () => {
    setDisplayModal(true);
  };

  useEffect(() => {
    window.scrollTo(0, 0);
    const runLocalData = async () => {};
    runLocalData();
  });

  return (
    <div className='my-0 mx-10'>
      <Button onClick={showDisplayModal}>Add video +</Button>
      {displayModal && (
        <VideoFormModal hideModal={() => setDisplayModal(false)} />
      )}
      <table className='w-full text-sm text-left rtl:text-right text-body'>
        <thead className='text-sm text-body bg-neutral-secondary-medium border-b border-default-medium'>
          <tr>
            <th scope='col' className='px-6 py-3 font-medium'>
              Title
            </th>
            <th scope='col' className='px-6 py-3 font-medium'>
              Image
            </th>
            <th scope='col' className='px-6 py-3 font-medium'>
              Other
            </th>
            <th scope='col' className='px-6 py-3  font-medium'>
              Action
            </th>
          </tr>
        </thead>
        <tbody>
          <tr className='bg-neutral-primary-soft border-b border-default hover:bg-neutral-secondary-medium'>
            <th
              scope='row'
              className='px-6 py-4 font-medium text-heading whitespace-nowrap'
            >
              Apple MacBook Pro 17"
            </th>
            <td className='px-6 py-4'>Silver</td>
            <td className='px-6 py-4'>Laptop</td>
            <td className='flex items-center px-6 py-4'>
              <a
                href='#'
                className='font-medium text-primary-500 hover:underline'
              >
                Editer
              </a>
              <a
                href='#'
                className='font-medium text-red-700 hover:underline ms-3'
              >
                Supprimer
              </a>
            </td>
          </tr>
          <tr className='bg-neutral-primary-soft border-b border-default hover:bg-neutral-secondary-medium'>
            <th
              scope='row'
              className='px-6 py-4 font-medium text-heading whitespace-nowrap'
            >
              Microsoft Surface Pro
            </th>
            <td className='px-6 py-4'>White</td>
            <td className='px-6 py-4'>Laptop PC</td>
            <td className='flex items-center px-6 py-4'>
              <a
                href='#'
                className='font-medium text-primary-500 hover:underline'
              >
                Editer
              </a>
              <a
                href='#'
                className='font-medium text-red-700 hover:underline ms-3'
              >
                Supprimer
              </a>
            </td>
          </tr>
          <tr className='bg-neutral-primary-soft border-b border-default hover:bg-neutral-secondary-medium'>
            <th
              scope='row'
              className='px-6 py-4 font-medium text-heading whitespace-nowrap'
            >
              Magic Mouse 2
            </th>
            <td className='px-6 py-4'>Black</td>
            <td className='px-6 py-4'>Accessories</td>
            <td className='flex items-center px-6 py-4'>
              <a
                href='#'
                className='font-medium text-primary-500 hover:underline'
              >
                Editer
              </a>
              <a
                href='#'
                className='font-medium text-red-700 hover:underline ms-3'
              >
                Supprimer
              </a>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}

export default Container;
