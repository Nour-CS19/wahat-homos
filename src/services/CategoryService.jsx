import { 
    collection, 
    getDocs, 
    addDoc, 
    updateDoc, 
    deleteDoc, 
    doc, 
    orderBy, 
    query 
  } from 'firebase/firestore';
  import { db } from '../firebase/config';
  
  const COLLECTION_NAME = 'categories';
  
  /**
   * ✅ Get all categories (ordered by nameEn)
   */
  export const getAllCategories = async () => {
    try {
      const catRef = collection(db, COLLECTION_NAME);
      const q = query(catRef, orderBy('nameEn'));
      const snapshot = await getDocs(q);
  
      const categories = [];
      snapshot.forEach((docSnap) => {
        categories.push({
          id: docSnap.id,
          ...docSnap.data(),
        });
      });
  
      console.log(`✅ Fetched ${categories.length} categories`);
      return categories;
    } catch (error) {
      console.error('❌ Error fetching categories:', error);
      throw error;
    }
  };
  
  /**
   * ➕ Add new category
   * @param {Object} categoryData - { key, nameEn, nameAr }
   */
  export const addCategory = async (categoryData) => {
    try {
      const docRef = await addDoc(collection(db, COLLECTION_NAME), {
        ...categoryData,
        createdAt: new Date().toISOString(),
      });
  
      console.log('✅ Category added:', docRef.id);
      return { id: docRef.id, ...categoryData };
    } catch (error) {
      console.error('❌ Error adding category:', error);
      throw error;
    }
  };
  
  /**
   * ✏️ Update category
   */
  export const updateCategory = async (categoryId, updatedData) => {
    try {
      const catRef = doc(db, COLLECTION_NAME, categoryId);
      await updateDoc(catRef, {
        ...updatedData,
        updatedAt: new Date().toISOString(),
      });
      console.log('✅ Category updated:', categoryId);
      return { id: categoryId, ...updatedData };
    } catch (error) {
      console.error('❌ Error updating category:', error);
      throw error;
    }
  };
  
  /**
   * 🗑️ Delete category
   */
  export const deleteCategory = async (categoryId) => {
    try {
      const catRef = doc(db, COLLECTION_NAME, categoryId);
      await deleteDoc(catRef);
      console.log('✅ Category deleted:', categoryId);
      return categoryId;
    } catch (error) {
      console.error('❌ Error deleting category:', error);
      throw error;
    }
  };
  