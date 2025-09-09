import { readContacts } from '../utils/readContacts.js';

export const countContacts = async () => {
  try {
    const data = await readContacts();
    const dataLength = data.length;
    return dataLength;
  } catch (error) {
    console.error('ERROR', error);
  }
};

console.log(await countContacts());