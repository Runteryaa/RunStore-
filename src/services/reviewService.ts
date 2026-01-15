import {
  collection,
  addDoc,
  getDocs,
  query,
  orderBy,
  Timestamp,
  doc,
} from "firebase/firestore";
import { db } from "../config/firebase";
import { Review } from "../types";

const APPS_COLLECTION = "apps";
// Use 'comments' as requested, or keep 'reviews' if preferred.
// The existing code used 'reviews'. The prompt says 'comments'.
// I will use 'comments' to match prompt strictly.
const COMMENTS_COLLECTION = "comments";

/**
 * Fetch reviews for a specific app
 */
export async function getReviews(appId: string): Promise<Review[]> {
  try {
    const reviewsRef = collection(
      db,
      APPS_COLLECTION,
      appId,
      COMMENTS_COLLECTION
    );
    const q = query(reviewsRef, orderBy("createdAt", "desc"));
    const snapshot = await getDocs(q);

    const reviews: Review[] = [];
    snapshot.forEach((docSnap) => {
      const data = docSnap.data();
      reviews.push({
        id: docSnap.id,
        appId,
        ...data,
      } as Review);
    });

    return reviews;
  } catch (error) {
    console.error("Error fetching reviews:", error);
    throw error;
  }
}

/**
 * Add a new review for an app
 */
export async function addReview(
  appId: string,
  reviewData: Omit<Review, "id" | "appId" | "createdAt">
): Promise<Review> {
  try {
    const reviewsRef = collection(
      db,
      APPS_COLLECTION,
      appId,
      COMMENTS_COLLECTION
    );

    const newReview = {
      ...reviewData,
      createdAt: Date.now(),
    };

    const docRef = await addDoc(reviewsRef, newReview);

    return {
      id: docRef.id,
      appId,
      ...newReview,
    };
  } catch (error) {
    console.error("Error adding review:", error);
    throw error;
  }
}
