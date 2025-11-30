import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { LineChart } from "@/components/line-chart"
import { BarChart } from "@/components/bar-chart"
import { CircularProgress } from "@/components/circular-progress"
import { ProgressBar } from "@/components/progress-bar"
import { USMap } from "@/components/us-map"
import { Gauge } from "@/components/gauge"
import { Download, Share2 } from "lucide-react"

export default function Dashboard() {
  return (
    <div className="container mx-auto p-6">
      <div className="mb-6">
        <h1 className="text-3xl font-bold mb-2">Dashboard</h1>
        <p className="text-muted-foreground">Overview of your sustainable business metrics</p>
      </div>

      {/* Filters */}
      <div className="bg-card/50 p-6 rounded-md mb-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div>
            <label className="block text-sm font-medium mb-2">Date Range</label>
            <Select defaultValue="last-12-months">
              <SelectTrigger>
                <SelectValue placeholder="Last 12 months" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="last-12-months">Last 12 months</SelectItem>
                <SelectItem value="last-6-months">Last 6 months</SelectItem>
                <SelectItem value="last-30-days">Last 30 days</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div>
            <label className="block text-sm font-medium mb-2">Product Category</label>
            <Select>
              <SelectTrigger>
                <SelectValue placeholder="—" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Categories</SelectItem>
                <SelectItem value="eco-friendly">Eco-Friendly</SelectItem>
                <SelectItem value="sustainable">Sustainable</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div>
            <label className="block text-sm font-medium mb-2">Region</label>
            <Select>
              <SelectTrigger>
                <SelectValue placeholder="—" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Regions</SelectItem>
                <SelectItem value="north">North</SelectItem>
                <SelectItem value="south">South</SelectItem>
                <SelectItem value="east">East</SelectItem>
                <SelectItem value="west">West</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </div>

      {/* Sales Overview */}
      <div className="mb-8">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-2xl font-bold">Sales Overview</h2>
          <p className="text-sm text-muted-foreground">Last updated: April 24, 2024</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          <Card className="p-6">
            <h3 className="text-lg font-medium mb-2">Total Revenue</h3>
            <div className="flex items-end justify-between">
              <p className="text-4xl font-bold">$120,450</p>
              <div className="w-1/3 h-16">
                <LineChart
                  data={[20, 25, 30, 35, 40, 45, 50, 55, 60, 65, 70, 75]}
                  color="#8ba57e"
                  fillColor="#e8efe3"
                />
              </div>
            </div>
          </Card>
          <Card className="p-6">
            <h3 className="text-lg font-medium mb-2">Monthly Sales</h3>
            <div className="h-16">
              <LineChart data={[30, 40, 35, 50, 45, 60, 55, 65, 60, 70, 75, 85]} color="#5c7851" fillColor="#e8efe3" />
            </div>
          </Card>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="p-6">
            <h3 className="text-lg font-medium mb-2">Top Products</h3>
            <div className="space-y-3 mb-4">
              <BarChart value={85} color="#5c7851" />
              <BarChart value={60} color="#8ba57e" />
              <BarChart value={35} color="#a9c199" />
            </div>
            <div className="h-8 mt-4">
              <LineChart
                data={[30, 32, 35, 34, 36, 38, 40, 42, 44, 45, 47, 50]}
                color="#8ba57e"
                fillColor="transparent"
              />
            </div>
          </Card>
          <Card className="p-6">
            <h3 className="text-lg font-medium mb-2">Avg. Order Value</h3>
            <div className="flex flex-col items-center justify-center">
              <CircularProgress value={70} color="#5c7851" bgColor="#e8efe3" />
              <div className="flex justify-between w-full mt-4">
                <div>
                  <p className="text-sm">Sustainable</p>
                  <ProgressBar value={85} color="#5c7851" />
                </div>
                <p className="font-bold">8.5</p>
              </div>
            </div>
          </Card>
          <Card className="p-6">
            <h3 className="text-lg font-medium mb-2">Avg. Order Value</h3>
            <div className="h-16 mb-4">
              <LineChart
                data={[50, 45, 40, 42, 45, 43, 46, 44, 45, 47, 46, 48]}
                color="#8ba57e"
                fillColor="transparent"
              />
            </div>
            <div>
              <p className="text-sm mb-2">Units Shipped via Green Logistics</p>
              <div className="flex items-center gap-2">
                <ProgressBar value={70} color="#5c7851" className="flex-grow" />
                <div className="flex gap-1">
                  <div className="w-4 h-4 bg-[#5c7851]"></div>
                  <div className="w-4 h-4 bg-[#8ba57e]"></div>
                  <div className="w-4 h-4 bg-[#a9c199]"></div>
                  <div className="w-4 h-4 bg-[#d8e5d0]"></div>
                </div>
              </div>
            </div>
          </Card>
        </div>
      </div>

      {/* Sustainability Metrics */}
      <div className="mb-8">
        <h2 className="text-2xl font-bold mb-4">Sustainability Metrics</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
          <Card className="p-6">
            <h3 className="text-lg font-medium mb-2">
              Carbon Offset (kg CO<sub>2</sub>)
            </h3>
            <div className="flex items-end justify-between">
              <p className="text-4xl font-bold">18,200</p>
              <div className="w-1/3 h-16">
                <LineChart
                  data={[30, 35, 32, 40, 38, 45, 50, 55, 60, 65, 75, 85]}
                  color="#8ba57e"
                  fillColor="#e8efe3"
                />
              </div>
            </div>
          </Card>
          <Card className="p-6">
            <h3 className="text-lg font-medium mb-2">Sustainable Materials %</h3>
            <p className="text-4xl font-bold">65%</p>
          </Card>
          <Card className="p-6">
            <h3 className="text-lg font-medium mb-2">Forecasting</h3>
            <div className="h-16">
              <LineChart data={[30, 35, 40, 45, 50, 55, 60, 65, 70, 75, 80, 85]} color="#5c7851" fillColor="#e8efe3" />
            </div>
          </Card>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="p-6">
            <h3 className="text-lg font-medium mb-2">Ethical Suppliers</h3>
            <p className="text-4xl font-bold mb-2">8.5</p>
            <div className="h-1 bg-[#e8efe3] w-32">
              <div className="h-1 bg-[#5c7851] w-[85%]"></div>
            </div>
            <div className="h-24 mt-4">
              <USMap color="#a9c199" />
            </div>
          </Card>
          <Card className="p-6">
            <h3 className="text-lg font-medium mb-2">Customers by Region</h3>
            <div className="h-32 mb-2">
              <USMap color="#8ba57e" showRegions={true} />
            </div>
            <p className="text-right font-bold">280</p>
          </Card>
          <Card className="p-6">
            <h3 className="text-lg font-medium mb-2">Average Customer LTV</h3>
            <p className="text-4xl font-bold mb-4">$280</p>
            <div className="flex justify-center">
              <Gauge value={45} color="#8ba57e" bgColor="#e8efe3" />
            </div>
          </Card>
        </div>
      </div>

      {/* Footer */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Button variant="outline" className="h-14 flex gap-2">
          <Download className="h-4 w-4" />
          Download Report as PDF
        </Button>
        <Button variant="outline" className="h-14 flex gap-2">
          <Share2 className="h-4 w-4" />
          Share Dashboard Link
        </Button>
      </div>
    </div>
  )
}
