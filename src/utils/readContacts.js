import { PATH_DB } from '../constants/contacts.js';
import fs from 'node:fs';

export const readContacts = async () => {
  try {
    const content = await fs.promises.readFile(PATH_DB);
    return JSON.parse(content.toString());
  } catch (error) {
    console.log('Error:', error);
  }
};