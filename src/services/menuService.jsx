import { collection, getDocs, query, orderBy } from 'firebase/firestore';
import { db } from '../firebase/config';

const COLLECTION_NAME = 'menuItems';

/**
 * Fetch all menu items from Firestore
 * @returns {Promise<Array>} Array of menu items
 */
export const getAllMenuItems = async () => {
  try {
    const menuRef = collection(db, COLLECTION_NAME);
    const q = query(menuRef, orderBy('category'));
    const querySnapshot = await getDocs(q);
    
    const items = [];
    querySnapshot.forEach((doc) => {
      items.push({
        id: doc.id,
        ...doc.data()
      });
    });
    
    console.log(`✅ Fetched ${items.length} menu items`);
    return items;
  } catch (error) {
    console.error('❌ Error fetching menu items:', error);
    throw error;
  }
};