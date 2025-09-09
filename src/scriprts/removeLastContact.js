import { readContacts } from '../utils/readContacts.js';
import { writeContacts } from '../utils/writeContacts.js';

export const removeLastContact = async () => {
  try {
    const data = await readContacts();

    if (data.length === 0) {
      return;
    }
    const newData = data.slice(0, -1);
    writeContacts(newData);
  } catch (error) {
    console.error('ERROR', error);
  }
};

removeLastContact();