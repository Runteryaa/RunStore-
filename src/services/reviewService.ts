import {
  collection,
  addDoc,
  getDocs,
  query,
  orderBy,
  serverTimestamp,
  Timestamp,
} from "firebase/firestore";
import { db } from "../config/firebase";
import { Review } from "../types";

type ReviewInput = Omit<Review, "id" | "createdAt">;

export async function addReview(
  appId: string,
  review: ReviewInput
): Promise<Review> {
  const reviewsRef = collection(db, "apps", appId, "reviews");

  const docRef = await addDoc(reviewsRef, {
    ...review,
    createdAt: serverTimestamp(),
  });

  const newReview: Review = {
    id: docRef.id,
    appId: review.appId,
    userId: review.userId,
    userName: review.userName,
    rating: review.rating,
    content: review.content,
    createdAt: Date.now(),
  };

  return newReview;
}

export async function getReviews(appId: string): Promise<Review[]> {
  const reviewsRef = collection(db, "apps", appId, "reviews");
  const q = query(reviewsRef, orderBy("createdAt", "desc"));

  const querySnapshot = await getDocs(q);

  const reviews: Review[] = querySnapshot.docs.map((doc) => {
    const data = doc.data();
    return {
      id: doc.id,
      appId: appId,
      userId: data.userId,
      userName: data.userName,
      rating: data.rating,
      content: data.content,
      createdAt:
        data.createdAt instanceof Timestamp
          ? data.createdAt.toMillis()
          : data.createdAt || Date.now(),
    };
  });

  return reviews;
}
