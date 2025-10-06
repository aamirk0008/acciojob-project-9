"use client"

import { Link } from "react-router-dom"
// import { Card, CardContent } from "@/components/ui/card"

function truncate(text, max) {
  return text.length > max ? text.slice(0, max).trimEnd() + "..." : text
}

export default function PostCard({ post }) {
  const title = truncate(post.title, 24)
  const body = truncate(post.body, 72)
  const showReadMore = post.body.length > 72

  return (
    <Card className="overflow-hidden border border-border bg-card shadow-sm transition hover:shadow-md">
      <CardContent className="p-0">
        {/* Image */}
        <img
          src={`https://picsum.photos/400/240?random=${post.id}`}
          alt="Post cover"
          className="h-40 w-full object-cover"
        />

        {/* Text */}
        <div className="p-4">
          <p className="mb-1 text-xs text-muted-foreground">User ID: {post.userId}</p>
          <p className="mb-2 text-sm font-medium">{title}</p>
          <p className="mb-2 text-sm text-muted-foreground">{body}</p>

          <Link to={`/item/${post.id}`} className="text-sm font-medium text-primary underline underline-offset-4">
            {showReadMore ? "Read More..." : "Open"}
          </Link>
        </div>
      </CardContent>
    </Card>
  )
}
