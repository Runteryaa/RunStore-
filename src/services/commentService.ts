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
import { Comment } from "../types";

type CommentInput = Omit<Comment, "id" | "createdAt">;

export async function addComment(
  appId: string,
  comment: CommentInput
): Promise<Comment> {
  const commentsRef = collection(db, "apps", appId, "comments");

  const docRef = await addDoc(commentsRef, {
    ...comment,
    createdAt: serverTimestamp(),
  });

  const newComment: Comment = {
    id: docRef.id,
    appId: comment.appId,
    userId: comment.userId,
    userName: comment.userName,
    rating: comment.rating,
    content: comment.content,
    createdAt: Date.now(),
  };

  return newComment;
}

export async function getComments(appId: string): Promise<Comment[]> {
  const commentsRef = collection(db, "apps", appId, "comments");
  const q = query(commentsRef, orderBy("createdAt", "desc"));

  const querySnapshot = await getDocs(q);

  const comments: Comment[] = querySnapshot.docs.map((doc) => {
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

  return comments;
}
