import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Filter, Flag, MessageSquare, MoreHorizontal, Search, Star, ThumbsUp } from "lucide-react"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"

// Sample data
const reviews = [
  {
    id: "1",
    platform: "google",
    author: "Jamie Lee",
    date: "2024-04-10",
    rating: 5,
    content:
      "I love how this company prioritizes sustainability in all their products. The bamboo toothbrush I purchased is excellent quality and the packaging was minimal and plastic-free. Will definitely order again!",
    sentiment: "positive",
    flagged: false,
    replied: true,
  },
  {
    id: "2",
    platform: "facebook",
    author: "Alex Morgan",
    date: "2024-04-08",
    rating: 4,
    content:
      "Great products overall. The reusable bags are sturdy and well-made. Shipping was a bit slow, but worth the wait for eco-friendly items.",
    sentiment: "positive",
    flagged: false,
    replied: false,
  },
  {
    id: "3",
    platform: "yelp",
    author: "Taylor Smith",
    date: "2024-04-05",
    rating: 2,
    content:
      "Disappointed with my recent order. The product quality was good, but the delivery took over 3 weeks and there was no communication about the delay.",
    sentiment: "negative",
    flagged: true,
    replied: true,
  },
  {
    id: "4",
    platform: "google",
    author: "Jordan Rivera",
    date: "2024-04-02",
    rating: 5,
    content:
      "Absolutely love this company's commitment to the environment. Their cleaning products work just as well as conventional ones but without the harmful chemicals. The glass bottles are beautiful too!",
    sentiment: "positive",
    flagged: false,
    replied: false,
  },
  {
    id: "5",
    platform: "facebook",
    author: "Casey Johnson",
    date: "2024-03-28",
    rating: 3,
    content:
      "The products are good quality and I appreciate the eco-friendly approach. However, I think the prices are a bit high compared to similar sustainable brands.",
    sentiment: "neutral",
    flagged: false,
    replied: true,
  },
]

// Platform icon component
const PlatformBadge = ({ platform }: { platform: string }) => {
  switch (platform) {
    case "google":
      return (
        <Badge variant="outline" className="bg-red-50">
          Google
        </Badge>
      )
    case "facebook":
      return (
        <Badge variant="outline" className="bg-blue-50">
          Facebook
        </Badge>
      )
    case "yelp":
      return (
        <Badge variant="outline" className="bg-red-50">
          Yelp
        </Badge>
      )
    default:
      return null
  }
}

// Star rating component
const StarRating = ({ rating }: { rating: number }) => {
  return (
    <div className="flex">
      {[...Array(5)].map((_, i) => (
        <Star key={i} className={`h-4 w-4 ${i < rating ? "text-yellow-400 fill-yellow-400" : "text-gray-300"}`} />
      ))}
    </div>
  )
}

export default function ReviewsPage() {
  return (
    <div className="container mx-auto p-6">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-3xl font-bold mb-2">Reviews</h1>
          <p className="text-muted-foreground">Monitor and respond to customer feedback</p>
        </div>
        <Button className="bg-green-500 hover:bg-green-600">Sync Reviews</Button>
      </div>

      <Card className="mb-6">
        <div className="p-4 flex flex-col sm:flex-row gap-4">
          <div className="relative flex-grow">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input type="search" placeholder="Search reviews..." className="pl-8" />
          </div>
          <div className="flex gap-2">
            <Select defaultValue="all">
              <SelectTrigger className="w-[150px]">
                <SelectValue placeholder="All Platforms" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Platforms</SelectItem>
                <SelectItem value="google">Google</SelectItem>
                <SelectItem value="facebook">Facebook</SelectItem>
                <SelectItem value="yelp">Yelp</SelectItem>
              </SelectContent>
            </Select>
            <Select defaultValue="all">
              <SelectTrigger className="w-[150px]">
                <SelectValue placeholder="All Ratings" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Ratings</SelectItem>
                <SelectItem value="5">5 Stars</SelectItem>
                <SelectItem value="4">4 Stars</SelectItem>
                <SelectItem value="3">3 Stars</SelectItem>
                <SelectItem value="2">2 Stars</SelectItem>
                <SelectItem value="1">1 Star</SelectItem>
              </SelectContent>
            </Select>
            <Button variant="outline" className="flex gap-2">
              <Filter className="h-4 w-4" />
              Filters
            </Button>
          </div>
        </div>
      </Card>

      <div className="space-y-4">
        {reviews.map((review) => (
          <Card key={review.id} className="p-6">
            <div className="flex justify-between items-start">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center">
                  <span className="font-medium text-gray-600">{review.author.charAt(0)}</span>
                </div>
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="font-medium">{review.author}</h3>
                    <PlatformBadge platform={review.platform} />
                    {review.flagged && (
                      <Badge variant="outline" className="bg-red-50 text-red-600">
                        Flagged
                      </Badge>
                    )}
                  </div>
                  <div className="flex items-center gap-2 mb-2">
                    <StarRating rating={review.rating} />
                    <span className="text-sm text-muted-foreground">{new Date(review.date).toLocaleDateString()}</span>
                  </div>
                  <p className="text-sm mb-4">{review.content}</p>
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm" className="h-8 flex gap-1">
                      <MessageSquare className="h-3 w-3" />
                      {review.replied ? "Edit Reply" : "Reply"}
                    </Button>
                    <Button variant="ghost" size="sm" className="h-8 flex gap-1">
                      <ThumbsUp className="h-3 w-3" />
                      Thank
                    </Button>
                    <Button variant="ghost" size="sm" className="h-8 flex gap-1">
                      <Flag className="h-3 w-3" />
                      Flag
                    </Button>
                  </div>
                </div>
              </div>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="icon" className="h-8 w-8">
                    <MoreHorizontal className="h-4 w-4" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuItem>Mark as read</DropdownMenuItem>
                  <DropdownMenuItem>Add to testimonials</DropdownMenuItem>
                  <DropdownMenuItem>Archive</DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </Card>
        ))}
      </div>
    </div>
  )
}
