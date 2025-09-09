import { createFakeContact } from '../utils/createFakeContact.js';
import { readContacts } from '../utils/readContacts.js';
import { writeContacts } from '../utils/writeContacts.js';

export const addOneContact = async () => {
  try {
    const data = await readContacts();

    data.push(createFakeContact());

    writeContacts(data);
  } catch (error) {
    console.error('ERROR', error);
  }
};

addOneContact();