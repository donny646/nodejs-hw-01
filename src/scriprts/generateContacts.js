import { createFakeContact } from '../utils/createFakeContact.js';
import { readContacts } from '../utils/readContacts.js';
import { writeContacts } from '../utils/writeContacts.js';

const generateContacts = async (number) => {
  try {
    const data = await readContacts();

    const newContacts = [];

    for (let i = 0; i < number; i++) {
      newContacts.push(createFakeContact());
    }

    const updatedContacts = [...data, ...newContacts];

    writeContacts(updatedContacts);
  } catch (error) {
    console.error('ERROR', error);
  }
};

generateContacts(2);