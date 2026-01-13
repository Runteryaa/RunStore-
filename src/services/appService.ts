import {
  collection,
  doc,
  getDocs,
  getDoc,
  setDoc,
  query,
  orderBy,
} from "firebase/firestore";
import { db } from "../config/firebase";
import { App } from "../types";
import { mockApps } from "../data/mockApps";

const APPS_COLLECTION = "apps";

/**
 * Fetch all apps from Firestore
 */
export async function getAllApps(): Promise<App[]> {
  try {
    const appsRef = collection(db, APPS_COLLECTION);
    const q = query(appsRef, orderBy("title"));
    const snapshot = await getDocs(q);

    const apps: App[] = [];
    snapshot.forEach((docSnap) => {
      apps.push({ id: docSnap.id, ...docSnap.data() } as App);
    });

    return apps;
  } catch (error) {
    console.error("Error fetching apps:", error);
    throw error;
  }
}

/**
 * Fetch a single app by ID from Firestore
 */
export async function getAppById(id: string): Promise<App | null> {
  try {
    const docRef = doc(db, APPS_COLLECTION, id);
    const docSnap = await getDoc(docRef);

    if (docSnap.exists()) {
      return { id: docSnap.id, ...docSnap.data() } as App;
    }

    return null;
  } catch (error) {
    console.error("Error fetching app by ID:", error);
    throw error;
  }
}

/**
 * Seed the Firestore database with mock app data
 * Uses setDoc with specific IDs to maintain consistent links
 */
export async function seedApps(): Promise<{ success: boolean; count: number }> {
  try {
    let count = 0;

    for (const app of mockApps) {
      const docRef = doc(db, APPS_COLLECTION, app.id);

      // Check if document already exists
      const existingDoc = await getDoc(docRef);

      if (!existingDoc.exists()) {
        // Remove id from the data since it's stored as the document ID
        const { id, ...appData } = app;
        await setDoc(docRef, appData);
        count++;
      }
    }

    return { success: true, count };
  } catch (error) {
    console.error("Error seeding apps:", error);
    throw error;
  }
}

/**
 * Force seed all apps (overwrites existing data)
 */
export async function forceSeedApps(): Promise<{
  success: boolean;
  count: number;
}> {
  try {
    let count = 0;

    for (const app of mockApps) {
      const docRef = doc(db, APPS_COLLECTION, app.id);
      const { id, ...appData } = app;
      await setDoc(docRef, appData);
      count++;
    }

    return { success: true, count };
  } catch (error) {
    console.error("Error force seeding apps:", error);
    throw error;
  }
}
