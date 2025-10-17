import { collection, addDoc } from 'firebase/firestore';
import { db } from '../firebase/config';

const COLLECTION_NAME = 'menuItems';

const sampleMenuItems = [
  {
    nameAr: "لاتيه",
    nameEn: "Latte",
    descriptionAr: "قهوة إسبريسو مع حليب مبخر",
    descriptionEn: "Espresso with steamed milk",
    price: "15",
    category: "coffee"
  },
  {
    nameAr: "كابتشينو",
    nameEn: "Cappuccino",
    descriptionAr: "قهوة إسبريسو مع رغوة الحليب",
    descriptionEn: "Espresso with milk foam",
    price: "17",
    category: "coffee"
  },
  {
    nameAr: "شاي أخضر",
    nameEn: "Green Tea",
    descriptionAr: "شاي أخضر صحي ومنعش",
    descriptionEn: "Healthy and refreshing green tea",
    price: "10",
    category: "tea"
  },
  {
    nameAr: "عصير برتقال",
    nameEn: "Orange Juice",
    descriptionAr: "عصير برتقال طازج",
    descriptionEn: "Fresh orange juice",
    price: "15",
    category: "cold"
  }
];

export const seedMenuData = async () => {
  try {
    const menuRef = collection(db, COLLECTION_NAME);

    for (const item of sampleMenuItems) {
      await addDoc(menuRef, item);
      console.log(`✅ Added: ${item.nameEn}`);
    }

    console.log('🎉 Sample menu data added successfully!');
  } catch (error) {
    console.error('❌ Error seeding menu data:', error);
  }
};
