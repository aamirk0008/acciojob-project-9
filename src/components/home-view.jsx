"use client";

import { useEffect } from "react";
// import { Skeleton } from "@/components/ui/skeleton";
// import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { useAppDispatch, useAppSelector } from "../lib/hooks";
import { fetchPosts } from "../lib/post-slice";
import PostCard from "./post-card";

export default function HomeView() {
  const dispatch = useAppDispatch();
  const { items, status, error } = useAppSelector((s) => s.posts);

  useEffect(() => {
    if (status === "idle") {
      void dispatch(fetchPosts());
    }
  }, [dispatch, status]);

  if (status === "loading") {
    return (
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 9 }).map((_, i) => (
          <div key={i} className="rounded-lg border border-border p-4">
            <Skeleton className="mb-4 h-40 w-full rounded-md" />
            <Skeleton className="mb-2 h-4 w-24" />
            <Skeleton className="mb-2 h-4 w-3/5" />
            <Skeleton className="h-3 w-full" />
          </div>
        ))}
      </div>
    );
  }

  if (status === "failed") {
    return (
      <Alert variant="destructive" className="max-w-xl">
        <AlertTitle>Could not load posts</AlertTitle>
        <AlertDescription>{error ?? "Unknown error"}</AlertDescription>
      </Alert>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((post) => (
        <PostCard key={post.id} post={post} />
      ))}
    </div>
  );
}
