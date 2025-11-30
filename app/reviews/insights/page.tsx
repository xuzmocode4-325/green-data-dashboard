import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { ArrowDown, ArrowUp, Download, Star } from "lucide-react"
import { LineChart } from "@/components/line-chart"
import { CircularProgress } from "@/components/circular-progress"

// Sample data
const sentimentData = {
  positive: 68,
  neutral: 22,
  negative: 10,
}

const ratingDistribution = {
  5: 45,
  4: 30,
  3: 15,
  2: 7,
  1: 3,
}

const topKeywords = [
  { word: "sustainable", count: 87 },
  { word: "eco-friendly", count: 72 },
  { word: "quality", count: 65 },
  { word: "packaging", count: 58 },
  { word: "shipping", count: 42 },
  { word: "customer service", count: 38 },
  { word: "price", count: 35 },
  { word: "green", count: 30 },
  { word: "plastic-free", count: 28 },
  { word: "delivery", count: 25 },
]

const issueCategories = [
  { category: "Shipping Delays", count: 15, change: 5 },
  { category: "Product Quality", count: 8, change: -3 },
  { category: "Customer Service", count: 6, change: 0 },
  { category: "Website Issues", count: 4, change: -2 },
  { category: "Pricing Concerns", count: 3, change: 1 },
]

export default function ReviewInsightsPage() {
  return (
    <div className="container mx-auto p-6">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-3xl font-bold mb-2">Review Insights</h1>
          <p className="text-muted-foreground">Analyze customer feedback and sentiment trends</p>
        </div>
        <Button variant="outline" className="flex gap-2">
          <Download className="h-4 w-4" />
          Export Report
        </Button>
      </div>

      <Card className="mb-6">
        <div className="p-4 flex flex-col sm:flex-row gap-4 justify-between">
          <div className="flex items-center gap-2">
            <h2 className="text-lg font-medium">Analytics Overview</h2>
          </div>
          <div className="flex gap-2">
            <Select defaultValue="30days">
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Time Period" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="7days">Last 7 days</SelectItem>
                <SelectItem value="30days">Last 30 days</SelectItem>
                <SelectItem value="90days">Last 90 days</SelectItem>
                <SelectItem value="year">Last year</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
        <Card className="p-6">
          <h3 className="text-lg font-medium mb-4">Average Rating</h3>
          <div className="flex items-center justify-center mb-4">
            <div className="text-5xl font-bold mr-2">4.2</div>
            <div className="flex flex-col">
              <div className="flex">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className={`h-4 w-4 ${i < 4 ? "text-yellow-400 fill-yellow-400" : "text-gray-300"}`} />
                ))}
              </div>
              <div className="text-sm text-muted-foreground">Based on 342 reviews</div>
            </div>
          </div>
          <div className="h-40">
            <LineChart
              data={[4.0, 4.1, 4.0, 4.2, 4.3, 4.1, 4.2, 4.3, 4.4, 4.2, 4.3, 4.2]}
              color="#5c7851"
              fillColor="#e8efe3"
            />
          </div>
        </Card>

        <Card className="p-6">
          <h3 className="text-lg font-medium mb-4">Sentiment Analysis</h3>
          <div className="flex justify-center mb-4">
            <CircularProgress value={sentimentData.positive} color="#5c7851" bgColor="#e8efe3" />
          </div>
          <div className="grid grid-cols-3 gap-2 text-center">
            <div>
              <div className="text-sm font-medium mb-1">Positive</div>
              <Badge className="bg-green-100 text-green-800 hover:bg-green-100 w-full">{sentimentData.positive}%</Badge>
            </div>
            <div>
              <div className="text-sm font-medium mb-1">Neutral</div>
              <Badge variant="outline" className="w-full">
                {sentimentData.neutral}%
              </Badge>
            </div>
            <div>
              <div className="text-sm font-medium mb-1">Negative</div>
              <Badge className="bg-red-100 text-red-800 hover:bg-red-100 w-full">{sentimentData.negative}%</Badge>
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <h3 className="text-lg font-medium mb-4">Rating Distribution</h3>
          <div className="space-y-3">
            {Object.entries(ratingDistribution)
              .reverse()
              .map(([rating, percentage]) => (
                <div key={rating} className="flex items-center">
                  <div className="flex items-center w-12">
                    <span className="font-medium mr-1">{rating}</span>
                    <Star className="h-4 w-4 text-yellow-400 fill-yellow-400" />
                  </div>
                  <div className="flex-1 h-5 bg-gray-100 rounded-sm overflow-hidden">
                    <div className="h-full bg-green-500 rounded-sm" style={{ width: `${percentage}%` }}></div>
                  </div>
                  <div className="w-10 text-right text-sm">{percentage}%</div>
                </div>
              ))}
          </div>
        </Card>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        <Card className="p-6">
          <h3 className="text-lg font-medium mb-4">Top Keywords</h3>
          <div className="flex flex-wrap gap-2">
            {topKeywords.map((keyword) => (
              <Badge
                key={keyword.word}
                variant="outline"
                className="text-sm py-1 px-3"
                style={{
                  fontSize: `${Math.max(0.8, Math.min(1.5, 0.8 + keyword.count / 30))}rem`,
                  backgroundColor: `rgba(139, 165, 126, ${Math.max(0.1, Math.min(0.5, keyword.count / 100))})`,
                }}
              >
                {keyword.word} ({keyword.count})
              </Badge>
            ))}
          </div>
        </Card>

        <Card className="p-6">
          <h3 className="text-lg font-medium mb-4">Flagged Issues</h3>
          <div className="space-y-3">
            {issueCategories.map((issue) => (
              <div key={issue.category} className="flex items-center justify-between">
                <div className="flex-1">
                  <div className="flex items-center">
                    <span className="font-medium">{issue.category}</span>
                    {issue.change !== 0 && (
                      <Badge
                        variant="outline"
                        className={`ml-2 ${issue.change > 0 ? "bg-red-50 text-red-600" : "bg-green-50 text-green-600"}`}
                      >
                        {issue.change > 0 ? (
                          <ArrowUp className="h-3 w-3 mr-1" />
                        ) : (
                          <ArrowDown className="h-3 w-3 mr-1" />
                        )}
                        {Math.abs(issue.change)}
                      </Badge>
                    )}
                  </div>
                  <div className="w-full h-1 bg-gray-100 rounded-full mt-1">
                    <div
                      className="h-1 bg-amber-500 rounded-full"
                      style={{ width: `${(issue.count / 15) * 100}%` }}
                    ></div>
                  </div>
                </div>
                <div className="text-right ml-4">
                  <span className="font-medium">{issue.count}</span>
                  <span className="text-sm text-muted-foreground"> mentions</span>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      <Card>
        <Tabs defaultValue="trends">
          <div className="p-4 border-b">
            <TabsList>
              <TabsTrigger value="trends">Rating Trends</TabsTrigger>
              <TabsTrigger value="platforms">Platform Comparison</TabsTrigger>
              <TabsTrigger value="products">Product Analysis</TabsTrigger>
            </TabsList>
          </div>

          <TabsContent value="trends" className="p-6">
            <div className="h-80">
              <LineChart
                data={[4.0, 4.1, 4.0, 4.2, 4.3, 4.1, 4.2, 4.3, 4.4, 4.2, 4.3, 4.2]}
                color="#5c7851"
                fillColor="#e8efe3"
              />
            </div>
          </TabsContent>

          <TabsContent value="platforms" className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Card className="p-4 border">
                <div className="flex items-center justify-between mb-2">
                  <h4 className="font-medium">Google</h4>
                  <div className="flex">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`h-3 w-3 ${i < 4 ? "text-yellow-400 fill-yellow-400" : "text-gray-300"}`}
                      />
                    ))}
                  </div>
                </div>
                <div className="flex justify-between text-sm">
                  <span>4.3 average</span>
                  <span className="text-muted-foreground">156 reviews</span>
                </div>
              </Card>

              <Card className="p-4 border">
                <div className="flex items-center justify-between mb-2">
                  <h4 className="font-medium">Facebook</h4>
                  <div className="flex">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`h-3 w-3 ${i < 4 ? "text-yellow-400 fill-yellow-400" : "text-gray-300"}`}
                      />
                    ))}
                  </div>
                </div>
                <div className="flex justify-between text-sm">
                  <span>4.1 average</span>
                  <span className="text-muted-foreground">98 reviews</span>
                </div>
              </Card>

              <Card className="p-4 border">
                <div className="flex items-center justify-between mb-2">
                  <h4 className="font-medium">Yelp</h4>
                  <div className="flex">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`h-3 w-3 ${i < 4 ? "text-yellow-400 fill-yellow-400" : "text-gray-300"}`}
                      />
                    ))}
                  </div>
                </div>
                <div className="flex justify-between text-sm">
                  <span>4.0 average</span>
                  <span className="text-muted-foreground">88 reviews</span>
                </div>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="products" className="p-6">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h4 className="font-medium">Bamboo Toothbrush Set</h4>
                <div className="flex items-center">
                  <div className="flex mr-2">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`h-3 w-3 ${i < 5 ? "text-yellow-400 fill-yellow-400" : "text-gray-300"}`}
                      />
                    ))}
                  </div>
                  <span className="text-sm">4.8 (56 reviews)</span>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <h4 className="font-medium">Reusable Produce Bags</h4>
                <div className="flex items-center">
                  <div className="flex mr-2">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`h-3 w-3 ${i < 4 ? "text-yellow-400 fill-yellow-400" : "text-gray-300"}`}
                      />
                    ))}
                  </div>
                  <span className="text-sm">4.5 (42 reviews)</span>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <h4 className="font-medium">Natural Cleaning Kit</h4>
                <div className="flex items-center">
                  <div className="flex mr-2">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`h-3 w-3 ${i < 4 ? "text-yellow-400 fill-yellow-400" : "text-gray-300"}`}
                      />
                    ))}
                  </div>
                  <span className="text-sm">4.2 (38 reviews)</span>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <h4 className="font-medium">Stainless Steel Water Bottle</h4>
                <div className="flex items-center">
                  <div className="flex mr-2">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`h-3 w-3 ${i < 4 ? "text-yellow-400 fill-yellow-400" : "text-gray-300"}`}
                      />
                    ))}
                  </div>
                  <span className="text-sm">4.0 (45 reviews)</span>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <h4 className="font-medium">Beeswax Food Wraps</h4>
                <div className="flex items-center">
                  <div className="flex mr-2">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`h-3 w-3 ${i < 4 ? "text-yellow-400 fill-yellow-400" : "text-gray-300"}`}
                      />
                    ))}
                  </div>
                  <span className="text-sm">3.9 (32 reviews)</span>
                </div>
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </Card>
    </div>
  )
}
