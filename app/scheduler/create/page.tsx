import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ArrowLeft, Calendar, Clock, Facebook, Hash, ImageIcon, Instagram, Linkedin, Save } from "lucide-react"
import Link from "next/link"
import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"

export default function CreatePostPage() {
  return (
    <div className="container mx-auto p-6">
      <div className="mb-6">
        <Link href="/scheduler" className="flex items-center text-muted-foreground hover:text-foreground mb-4">
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to calendar
        </Link>

        <h1 className="text-3xl font-bold mb-2">Create Post</h1>
        <p className="text-muted-foreground">Schedule a new post for your social media platforms</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <Card className="p-6">
            <h2 className="text-lg font-medium mb-4">Post Content</h2>

            <div className="space-y-4">
              <div>
                <Label htmlFor="title">Post Title</Label>
                <Input id="title" placeholder="Enter a title for your post" />
              </div>

              <div>
                <Label htmlFor="content">Content</Label>
                <Textarea id="content" placeholder="Write your post content here..." className="min-h-[200px]" />
              </div>

              <div>
                <Label htmlFor="hashtags">Hashtags</Label>
                <div className="flex items-center border rounded-md pl-2">
                  <Hash className="h-4 w-4 text-muted-foreground" />
                  <Input
                    id="hashtags"
                    placeholder="Add hashtags (separated by spaces)"
                    className="border-0 focus-visible:ring-0 focus-visible:ring-offset-0"
                  />
                </div>
              </div>

              <div>
                <Label>Media</Label>
                <div className="border border-dashed rounded-md p-8 text-center">
                  <div className="flex flex-col items-center">
                    <ImageIcon className="h-8 w-8 text-muted-foreground mb-2" />
                    <p className="text-sm text-muted-foreground mb-2">
                      Drag and drop images or videos here, or click to browse
                    </p>
                    <Button variant="outline" size="sm">
                      Upload Media
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <h2 className="text-lg font-medium mb-4">Preview</h2>

            <Tabs defaultValue="instagram">
              <TabsList className="mb-4">
                <TabsTrigger value="instagram" className="flex items-center gap-2">
                  <Instagram className="h-4 w-4" />
                  Instagram
                </TabsTrigger>
                <TabsTrigger value="facebook" className="flex items-center gap-2">
                  <Facebook className="h-4 w-4" />
                  Facebook
                </TabsTrigger>
                <TabsTrigger value="linkedin" className="flex items-center gap-2">
                  <Linkedin className="h-4 w-4" />
                  LinkedIn
                </TabsTrigger>
              </TabsList>

              <TabsContent value="instagram" className="border rounded-md p-4 min-h-[300px]">
                <div className="flex items-center gap-2 mb-3">
                  <div className="w-8 h-8 bg-green-400 rounded-full"></div>
                  <div>
                    <p className="font-medium">yourbusiness</p>
                    <p className="text-xs text-muted-foreground">Instagram Post Preview</p>
                  </div>
                </div>

                <div className="bg-muted rounded-md h-[200px] flex items-center justify-center mb-3">
                  <ImageIcon className="h-8 w-8 text-muted-foreground" />
                </div>

                <p className="text-sm">Your post content will appear here. #sustainability #ecofriendly</p>
              </TabsContent>

              <TabsContent value="facebook" className="border rounded-md p-4 min-h-[300px]">
                <div className="flex items-center gap-2 mb-3">
                  <div className="w-8 h-8 bg-green-400 rounded-full"></div>
                  <div>
                    <p className="font-medium">Your Business</p>
                    <p className="text-xs text-muted-foreground">Facebook Post Preview</p>
                  </div>
                </div>

                <div className="bg-muted rounded-md h-[200px] flex items-center justify-center mb-3">
                  <ImageIcon className="h-8 w-8 text-muted-foreground" />
                </div>

                <p className="text-sm">Your post content will appear here. #sustainability #ecofriendly</p>
              </TabsContent>

              <TabsContent value="linkedin" className="border rounded-md p-4 min-h-[300px]">
                <div className="flex items-center gap-2 mb-3">
                  <div className="w-8 h-8 bg-green-400 rounded-full"></div>
                  <div>
                    <p className="font-medium">Your Business</p>
                    <p className="text-xs text-muted-foreground">LinkedIn Post Preview</p>
                  </div>
                </div>

                <div className="bg-muted rounded-md h-[200px] flex items-center justify-center mb-3">
                  <ImageIcon className="h-8 w-8 text-muted-foreground" />
                </div>

                <p className="text-sm">Your post content will appear here. #sustainability #ecofriendly</p>
              </TabsContent>
            </Tabs>
          </Card>
        </div>

        <div className="space-y-6">
          <Card className="p-6">
            <h2 className="text-lg font-medium mb-4">Publishing Settings</h2>

            <div className="space-y-4">
              <div>
                <Label>Platforms</Label>
                <div className="space-y-2 mt-2">
                  <div className="flex items-center space-x-2">
                    <Checkbox id="instagram" defaultChecked />
                    <Label htmlFor="instagram" className="flex items-center gap-2">
                      <Instagram className="h-4 w-4" />
                      Instagram
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox id="facebook" defaultChecked />
                    <Label htmlFor="facebook" className="flex items-center gap-2">
                      <Facebook className="h-4 w-4" />
                      Facebook
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox id="linkedin" defaultChecked />
                    <Label htmlFor="linkedin" className="flex items-center gap-2">
                      <Linkedin className="h-4 w-4" />
                      LinkedIn
                    </Label>
                  </div>
                </div>
              </div>

              <div>
                <Label>Schedule</Label>
                <div className="flex items-center border rounded-md pl-2 mt-2">
                  <Calendar className="h-4 w-4 text-muted-foreground" />
                  <Input type="date" className="border-0 focus-visible:ring-0 focus-visible:ring-offset-0" />
                </div>
                <div className="flex items-center border rounded-md pl-2 mt-2">
                  <Clock className="h-4 w-4 text-muted-foreground" />
                  <Input type="time" className="border-0 focus-visible:ring-0 focus-visible:ring-offset-0" />
                </div>
              </div>

              <div>
                <Label>Hashtag Templates</Label>
                <Select>
                  <SelectTrigger className="mt-2">
                    <SelectValue placeholder="Select a template" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="eco">Eco-Friendly (#sustainable #green #eco)</SelectItem>
                    <SelectItem value="product">Product Launch (#new #launch #sustainable)</SelectItem>
                    <SelectItem value="promo">Promotion (#sale #discount #limited)</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </Card>

          <div className="flex gap-3">
            <Button className="flex-1 bg-green-500 hover:bg-green-600">Schedule Post</Button>
            <Button variant="outline" className="flex gap-2">
              <Save className="h-4 w-4" />
              Save Draft
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
