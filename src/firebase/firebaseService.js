import { ref, push, set, get, update, remove } from "firebase/database";
import { db } from "./firebaseConfig";

// Fetch all ledger records
export const fetchRecords = async () => {
  const dbRef = ref(db, "students");
  const snapshot = await get(dbRef);

  if (snapshot.exists()) {
    const rawData = snapshot.val();
    return Object.keys(rawData).map((id) => ({
      id,
      ...rawData[id],
    }));
  }
  return [];
};

// Create a new record in the ledger
export const createRecord = async (data) => {
  const dbRef = ref(db, "students");
  const newRef = push(dbRef);
  await set(newRef, data);
  return {
    id: newRef.key,
    ...data,
  };
};

// Modify an existing record in the ledger
export const modifyRecord = async (id, data) => {
  const dbRef = ref(db, `students/${id}`);
  await update(dbRef, data);
  return {
    id,
    ...data,
  };
};

// Delete a record from the ledger
export const deleteRecord = async (id) => {
  const dbRef = ref(db, `students/${id}`);
  await remove(dbRef);
  return id;
};
