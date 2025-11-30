import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { ChevronLeft, ChevronRight, Facebook, Instagram, Linkedin, MoreHorizontal, Plus } from "lucide-react"
import Link from "next/link"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"

// Sample data
const months = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
]

const currentMonth = 3 // April (0-indexed)
const currentYear = 2024

const posts = [
  {
    id: "1",
    date: "2024-04-10",
    time: "10:00 AM",
    title: "Earth Day Promotion",
    platforms: ["instagram", "facebook"],
    status: "published",
    engagement: {
      likes: 245,
      comments: 32,
      shares: 18,
    },
  },
  {
    id: "2",
    date: "2024-04-15",
    time: "2:00 PM",
    title: "Sustainable Product Launch",
    platforms: ["instagram", "facebook", "linkedin"],
    status: "scheduled",
    engagement: null,
  },
  {
    id: "3",
    date: "2024-04-22",
    time: "9:00 AM",
    title: "Earth Day Special",
    platforms: ["instagram"],
    status: "draft",
    engagement: null,
  },
  {
    id: "4",
    date: "2024-04-05",
    time: "11:30 AM",
    title: "Eco-Friendly Tips",
    platforms: ["facebook", "linkedin"],
    status: "published",
    engagement: {
      likes: 189,
      comments: 24,
      shares: 42,
    },
  },
  {
    id: "5",
    date: "2024-04-18",
    time: "3:15 PM",
    title: "Customer Spotlight: Green Innovations",
    platforms: ["instagram", "linkedin"],
    status: "scheduled",
    engagement: null,
  },
]

// Generate calendar days
const getDaysInMonth = (year: number, month: number) => {
  return new Date(year, month + 1, 0).getDate()
}

const getFirstDayOfMonth = (year: number, month: number) => {
  return new Date(year, month, 1).getDay()
}

const generateCalendarDays = (year: number, month: number) => {
  const daysInMonth = getDaysInMonth(year, month)
  const firstDay = getFirstDayOfMonth(year, month)

  // Previous month days to fill the first week
  const prevMonthDays = []
  const prevMonth = month === 0 ? 11 : month - 1
  const prevMonthYear = month === 0 ? year - 1 : year
  const daysInPrevMonth = getDaysInMonth(prevMonthYear, prevMonth)

  for (let i = 0; i < firstDay; i++) {
    prevMonthDays.unshift({
      date: new Date(prevMonthYear, prevMonth, daysInPrevMonth - i),
      isCurrentMonth: false,
    })
  }

  // Current month days
  const currentMonthDays = []
  for (let i = 1; i <= daysInMonth; i++) {
    currentMonthDays.push({
      date: new Date(year, month, i),
      isCurrentMonth: true,
    })
  }

  // Next month days to fill the last week
  const nextMonthDays = []
  const nextMonth = month === 11 ? 0 : month + 1
  const nextMonthYear = month === 11 ? year + 1 : year
  const totalDays = prevMonthDays.length + currentMonthDays.length
  const daysToAdd = 42 - totalDays // 6 rows of 7 days

  for (let i = 1; i <= daysToAdd; i++) {
    nextMonthDays.push({
      date: new Date(nextMonthYear, nextMonth, i),
      isCurrentMonth: false,
    })
  }

  return [...prevMonthDays, ...currentMonthDays, ...nextMonthDays]
}

const calendarDays = generateCalendarDays(currentYear, currentMonth)

// Helper function to get posts for a specific day
const getPostsForDay = (date: Date) => {
  const dateString = date.toISOString().split("T")[0]
  return posts.filter((post) => post.date === dateString)
}

// Platform icon component
const PlatformIcon = ({ platform }: { platform: string }) => {
  switch (platform) {
    case "instagram":
      return <Instagram className="h-3 w-3" />
    case "facebook":
      return <Facebook className="h-3 w-3" />
    case "linkedin":
      return <Linkedin className="h-3 w-3" />
    default:
      return null
  }
}

export default function SchedulerPage() {
  return (
    <div className="container mx-auto p-6">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-3xl font-bold mb-2">Content Calendar</h1>
          <p className="text-muted-foreground">Schedule and manage your social media posts</p>
        </div>
        <Link href="/scheduler/create">
          <Button className="bg-green-500 hover:bg-green-600">
            <Plus className="mr-2 h-4 w-4" /> Create Post
          </Button>
        </Link>
      </div>

      <Card className="mb-6">
        <div className="p-4 flex flex-col sm:flex-row gap-4 justify-between">
          <div className="flex items-center gap-2">
            <Button variant="outline" size="icon">
              <ChevronLeft className="h-4 w-4" />
            </Button>
            <h2 className="text-lg font-medium">
              {months[currentMonth]} {currentYear}
            </h2>
            <Button variant="outline" size="icon">
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
          <div className="flex gap-2">
            <Select defaultValue="all">
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="All Platforms" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Platforms</SelectItem>
                <SelectItem value="instagram">Instagram</SelectItem>
                <SelectItem value="facebook">Facebook</SelectItem>
                <SelectItem value="linkedin">LinkedIn</SelectItem>
              </SelectContent>
            </Select>
            <Button variant="outline">Today</Button>
          </div>
        </div>
      </Card>

      <Card>
        <div className="grid grid-cols-7 gap-px bg-muted">
          {/* Calendar header */}
          {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((day) => (
            <div key={day} className="bg-card p-2 text-center text-sm font-medium">
              {day}
            </div>
          ))}

          {/* Calendar days */}
          {calendarDays.map((day, index) => {
            const dayPosts = getPostsForDay(day.date)
            const isToday = day.date.toDateString() === new Date().toDateString()

            return (
              <div
                key={index}
                className={`bg-card min-h-[120px] p-2 ${!day.isCurrentMonth ? "text-muted-foreground" : ""} ${isToday ? "bg-green-50" : ""}`}
              >
                <div className="flex justify-between items-center mb-1">
                  <span className={`text-sm ${isToday ? "font-bold" : ""}`}>{day.date.getDate()}</span>
                  {day.isCurrentMonth && (
                    <Button variant="ghost" size="icon" className="h-6 w-6">
                      <Plus className="h-3 w-3" />
                    </Button>
                  )}
                </div>

                <div className="space-y-1">
                  {dayPosts.map((post) => (
                    <div
                      key={post.id}
                      className={`
                        text-xs p-1 rounded 
                        ${
                          post.status === "published"
                            ? "bg-green-100"
                            : post.status === "scheduled"
                              ? "bg-blue-100"
                              : "bg-gray-100"
                        }
                      `}
                    >
                      <div className="flex justify-between items-center">
                        <span className="font-medium truncate">{post.title}</span>
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="icon" className="h-5 w-5">
                              <MoreHorizontal className="h-3 w-3" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuItem>Edit</DropdownMenuItem>
                            <DropdownMenuItem>Duplicate</DropdownMenuItem>
                            <DropdownMenuItem>Delete</DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </div>
                      <div className="flex justify-between items-center mt-1">
                        <div className="flex gap-1">
                          {post.platforms.map((platform) => (
                            <div key={platform} className="text-muted-foreground">
                              <PlatformIcon platform={platform} />
                            </div>
                          ))}
                        </div>
                        <span>{post.time}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )
          })}
        </div>
      </Card>
    </div>
  )
}
