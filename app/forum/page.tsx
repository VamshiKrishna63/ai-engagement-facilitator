import { StudentForum } from "@/components/student-forum"

export default function ForumPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="container mx-auto py-8">
        <div className="mb-8 text-center">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Student Forum</h1>
          <p className="text-gray-600">Engage with your peers and share your learning journey</p>
        </div>
        <StudentForum />
      </div>
    </div>
  )
}
