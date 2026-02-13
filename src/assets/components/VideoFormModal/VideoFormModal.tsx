import {
  Button,
  Checkbox,
  FileInput,
  HelperText,
  Label,
  Modal,
  ModalBody,
  ModalFooter,
  ModalHeader,
  Select,
  Textarea,
  TextInput,
} from 'flowbite-react';
import React, { useEffect, type FC } from 'react';

interface VideoFormModalProps {
  hideModal: () => void;
}

const VideoFormModal: FC<VideoFormModalProps> = ({ hideModal }) => {
  useEffect(() => {
    window.scrollTo(0, 0);
    const runLocalData = async () => {};
    runLocalData();
  });
  return (
    <Modal show={true}>
      <ModalHeader>Ajouter une video</ModalHeader>
      <ModalBody>
        <form action=''>
          <div>
            <div className='mb-2 block'>
              <Label htmlFor='title'>Titre</Label>
            </div>
            <TextInput id='title' placeholder='Titre' required />
          </div>
          <div>
            <div className='mb-2 block'>
              <Label htmlFor='input-info'>Description</Label>
            </div>
            <Textarea
              id='description'
              placeholder='Description...'
              color='info'
              required
            />
          </div>
          <div>
            <div className='mb-2 block'>
              <Label htmlFor='title'>Image (poster)</Label>
            </div>
            <FileInput id='file' />
            <HelperText className='mt-1'>La capture de la video</HelperText>
          </div>
          <div>
            <div className='mb-2 block'>
              <Label htmlFor='title'>Video</Label>
            </div>
            <FileInput id='file' />
            <HelperText className='mt-1'>Le fichier video</HelperText>
          </div>
          <div>
            <div className='mb-2 block'>
              <Label htmlFor='title'>Categories: </Label>
            </div>
            <Select id='categories' name='categories' required multiple>
              <option value=''>Select video</option>
              <option value='Politique'>Politique</option>
              <option value='Education' >Education</option>
              <option value='Cuisine'>Cuisine</option>
              <option value='Voyage'>Voyage</option>
            </Select>
          </div>
          <div className='flex gap-2 mt-2'>
            <Checkbox id="accept" />
              <Label htmlFor="accept" className="flex">
                Video
              <a href="#" className="text-cyan-600 hover:underline dark:text-cyan-500">
                ? disponble
              </a>
            </Label>
          </div>
        </form>
      </ModalBody>
      <ModalFooter>
        <Button>Enregitrer</Button>
        <Button onClick={hideModal} color='alternative'>
          Annuler
        </Button>
      </ModalFooter>
    </Modal>
  );
};

export default VideoFormModal;
