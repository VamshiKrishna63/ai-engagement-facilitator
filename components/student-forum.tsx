"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { MessageSquare, Send, ThumbsUp, Reply } from "lucide-react"

interface ForumPost {
  id: number
  student_name: string
  content: string
  timestamp: string
  engagement_score: number
  likes: number
  replies: number
}

export function StudentForum() {
  const [posts, setPosts] = useState<ForumPost[]>([])
  const [newPost, setNewPost] = useState("")
  const [studentName, setStudentName] = useState("")

  useEffect(() => {
    // Mock forum posts
    setPosts([
      {
        id: 1,
        student_name: "Alice Johnson",
        content:
          "I found the latest assignment on machine learning really challenging but rewarding. The practical examples helped me understand the concepts better. Has anyone else tried implementing the neural network from scratch?",
        timestamp: "2024-01-15T10:30:00Z",
        engagement_score: 8.5,
        likes: 12,
        replies: 5,
      },
      {
        id: 2,
        student_name: "Bob Smith",
        content:
          "Can someone explain the difference between supervised and unsupervised learning? I'm still confused about when to use each approach.",
        timestamp: "2024-01-15T09:45:00Z",
        engagement_score: 6.2,
        likes: 8,
        replies: 3,
      },
      {
        id: 3,
        student_name: "Carol Davis",
        content:
          "Just finished the group project on data visualization. Working with my teammates was amazing - we learned so much from each other's perspectives. The collaborative approach really enhanced our understanding.",
        timestamp: "2024-01-15T09:15:00Z",
        engagement_score: 9.1,
        likes: 15,
        replies: 7,
      },
    ])
  }, [])

  const handleSubmitPost = async () => {
    if (!newPost.trim() || !studentName.trim()) return

    const post: ForumPost = {
      id: posts.length + 1,
      student_name: studentName,
      content: newPost,
      timestamp: new Date().toISOString(),
      engagement_score: Math.random() * 4 + 6, // Random score between 6-10
      likes: 0,
      replies: 0,
    }

    setPosts([post, ...posts])
    setNewPost("")
  }

  const getEngagementColor = (score: number) => {
    if (score >= 8) return "bg-green-100 text-green-800"
    if (score >= 6) return "bg-yellow-100 text-yellow-800"
    return "bg-red-100 text-red-800"
  }

  return (
    <div className="max-w-4xl mx-auto p-6 space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <MessageSquare className="w-5 h-5" />
            Student Discussion Forum
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input placeholder="Your name" value={studentName} onChange={(e) => setStudentName(e.target.value)} />
          </div>
          <Textarea
            placeholder="Share your thoughts, ask questions, or start a discussion..."
            value={newPost}
            onChange={(e) => setNewPost(e.target.value)}
            rows={4}
          />
          <Button onClick={handleSubmitPost} className="w-full">
            <Send className="w-4 h-4 mr-2" />
            Post to Forum
          </Button>
        </CardContent>
      </Card>

      <div className="space-y-4">
        {posts.map((post) => (
          <Card key={post.id} className="hover:shadow-md transition-shadow">
            <CardContent className="pt-6">
              <div className="flex items-start gap-4">
                <Avatar>
                  <AvatarFallback>
                    {post.student_name
                      .split(" ")
                      .map((n) => n[0])
                      .join("")}
                  </AvatarFallback>
                </Avatar>

                <div className="flex-1 space-y-3">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="font-semibold">{post.student_name}</h3>
                      <p className="text-sm text-gray-500">{new Date(post.timestamp).toLocaleString()}</p>
                    </div>
                    <Badge className={getEngagementColor(post.engagement_score)}>
                      Engagement: {post.engagement_score.toFixed(1)}
                    </Badge>
                  </div>

                  <p className="text-gray-700 leading-relaxed">{post.content}</p>

                  <div className="flex items-center gap-4 pt-2">
                    <Button variant="ghost" size="sm" className="text-gray-500">
                      <ThumbsUp className="w-4 h-4 mr-1" />
                      {post.likes}
                    </Button>
                    <Button variant="ghost" size="sm" className="text-gray-500">
                      <Reply className="w-4 h-4 mr-1" />
                      {post.replies} replies
                    </Button>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
