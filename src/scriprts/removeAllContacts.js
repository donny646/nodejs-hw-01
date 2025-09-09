import { readContacts } from '../utils/readContacts.js';
import { writeContacts } from '../utils/writeContacts.js';

export const removeAllContacts = async () => {
  try {
    const data = await readContacts();

    if (data.length === 0) {
      return;
    }

    writeContacts([]);
  } catch (error) {
    console.error('ERROR', error);
  }
};

removeAllContacts();