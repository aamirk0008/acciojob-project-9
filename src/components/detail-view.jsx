"use client"

import { useParams, Link as RouterLink } from "react-router-dom"
import { useAppSelector } from "../lib/hooks"

export default function DetailView() {
  const params = useParams()
  const id = Number(params.id)
  const { items } = useAppSelector((s) => s.posts)
  const post = items.find((p) => p.id === id)

  if (!post) {
    return (
      <div className="space-y-4">
        <p className="text-sm text-muted-foreground">
          Post not found. Go back to the{" "}
          <RouterLink to="/" className="font-medium text-primary underline underline-offset-4">
            Home
          </RouterLink>
          .
        </p>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between border-b border-border pb-3">
        <h2 className="text-lg font-semibold">Details Page For Post With ID {id}</h2>
        <RouterLink to="/" className="text-sm font-medium text-primary underline underline-offset-4">
          Back
        </RouterLink>
      </div>

      <img
        src={`https://picsum.photos/200/200?random=${post.id}`}
        alt="Post cover square"
        className="h-28 w-28 rounded-md object-cover"
      />

      <div className="space-y-4">
        <p className="text-base">
          <span className="font-semibold">User Id:</span> {post.userId}
        </p>
        <p className="text-base">
          <span className="font-semibold">Title:</span> {post.title}
        </p>
        <p className="text-base">
          <span className="font-semibold">Body:</span> {post.body}
        </p>
      </div>
    </div>
  )
}
