import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { ArrowLeft, Calendar, Edit, Mail, Phone, Plus, Tag, User2 } from "lucide-react"
import Link from "next/link"

// Sample data
const contacts = [
  {
    id: "1",
    name: "Alex Johnson",
    email: "alex@ecoshop.com",
    phone: "(555) 123-4567",
    company: "EcoShop",
    stage: "Customer",
    tags: ["Retail", "Eco-friendly"],
    lastContact: "2024-04-10",
    notes: [
      {
        id: "n1",
        date: "2024-04-10",
        content: "Discussed new eco-friendly product line. Alex is interested in our bamboo alternatives.",
      },
      {
        id: "n2",
        date: "2024-03-25",
        content: "Followed up on previous order. Everything arrived on time and in good condition.",
      },
    ],
    communications: [
      {
        id: "c1",
        date: "2024-04-10",
        type: "Email",
        subject: "New Product Line",
        content: "Hi Alex, Following up on our conversation about the new bamboo product line...",
      },
      {
        id: "c2",
        date: "2024-03-25",
        type: "Phone",
        subject: "Order Follow-up",
        content: "Called to check on order satisfaction. Alex confirmed everything was good.",
      },
    ],
    reminders: [
      {
        id: "r1",
        date: "2024-04-30",
        title: "Send product samples",
        completed: false,
      },
    ],
  },
  // Other contacts would be here
]

export default function ContactDetailPage({ params }: { params: { id: string } }) {
  const contact = contacts.find((c) => c.id === params.id) || contacts[0]

  return (
    <div className="container mx-auto p-6">
      <div className="mb-6">
        <Link href="/crm" className="flex items-center text-muted-foreground hover:text-foreground mb-4">
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to contacts
        </Link>

        <div className="flex justify-between items-start">
          <div>
            <h1 className="text-3xl font-bold mb-2">{contact.name}</h1>
            <div className="flex items-center gap-2 text-muted-foreground">
              <Badge
                variant={
                  contact.stage === "Customer" ? "default" : contact.stage === "Prospect" ? "secondary" : "outline"
                }
              >
                {contact.stage}
              </Badge>
              <span>•</span>
              <span>{contact.company}</span>
            </div>
          </div>
          <Button variant="outline" className="flex gap-2">
            <Edit className="h-4 w-4" />
            Edit Contact
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
        <Card className="p-6 md:col-span-1">
          <h2 className="text-lg font-medium mb-4">Contact Information</h2>

          <div className="space-y-4">
            <div className="flex items-start gap-3">
              <Mail className="h-5 w-5 text-muted-foreground mt-0.5" />
              <div>
                <p className="text-sm text-muted-foreground">Email</p>
                <p>{contact.email}</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Phone className="h-5 w-5 text-muted-foreground mt-0.5" />
              <div>
                <p className="text-sm text-muted-foreground">Phone</p>
                <p>{contact.phone}</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <User2 className="h-5 w-5 text-muted-foreground mt-0.5" />
              <div>
                <p className="text-sm text-muted-foreground">Company</p>
                <p>{contact.company}</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Tag className="h-5 w-5 text-muted-foreground mt-0.5" />
              <div>
                <p className="text-sm text-muted-foreground">Tags</p>
                <div className="flex flex-wrap gap-1 mt-1">
                  {contact.tags.map((tag) => (
                    <Badge key={tag} variant="outline" className="bg-green-50">
                      {tag}
                    </Badge>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </Card>

        <Card className="p-6 md:col-span-2">
          <Tabs defaultValue="notes">
            <TabsList className="mb-4">
              <TabsTrigger value="notes">Notes</TabsTrigger>
              <TabsTrigger value="communications">Communications</TabsTrigger>
              <TabsTrigger value="reminders">Reminders</TabsTrigger>
            </TabsList>

            <TabsContent value="notes">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-lg font-medium">Notes</h2>
                <Button size="sm" variant="outline" className="flex gap-1">
                  <Plus className="h-4 w-4" />
                  Add Note
                </Button>
              </div>

              <div className="space-y-4">
                {contact.notes.map((note) => (
                  <div key={note.id} className="border rounded-md p-4">
                    <div className="flex justify-between items-center mb-2">
                      <p className="text-sm text-muted-foreground">{new Date(note.date).toLocaleDateString()}</p>
                      <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                        <Edit className="h-4 w-4" />
                      </Button>
                    </div>
                    <p>{note.content}</p>
                  </div>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="communications">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-lg font-medium">Communications</h2>
                <Button size="sm" variant="outline" className="flex gap-1">
                  <Plus className="h-4 w-4" />
                  Log Communication
                </Button>
              </div>

              <div className="space-y-4">
                {contact.communications.map((comm) => (
                  <div key={comm.id} className="border rounded-md p-4">
                    <div className="flex justify-between items-center mb-2">
                      <div className="flex items-center gap-2">
                        {comm.type === "Email" ? (
                          <Mail className="h-4 w-4 text-muted-foreground" />
                        ) : (
                          <Phone className="h-4 w-4 text-muted-foreground" />
                        )}
                        <p className="font-medium">{comm.subject}</p>
                      </div>
                      <p className="text-sm text-muted-foreground">{new Date(comm.date).toLocaleDateString()}</p>
                    </div>
                    <p className="text-sm">{comm.content}</p>
                  </div>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="reminders">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-lg font-medium">Reminders</h2>
                <Button size="sm" variant="outline" className="flex gap-1">
                  <Plus className="h-4 w-4" />
                  Add Reminder
                </Button>
              </div>

              <div className="space-y-4">
                {contact.reminders.map((reminder) => (
                  <div key={reminder.id} className="border rounded-md p-4 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <Calendar className="h-5 w-5 text-muted-foreground" />
                      <div>
                        <p className="font-medium">{reminder.title}</p>
                        <p className="text-sm text-muted-foreground">{new Date(reminder.date).toLocaleDateString()}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Button size="sm" variant="outline">
                        Complete
                      </Button>
                      <Button size="sm" variant="ghost" className="h-8 w-8 p-0">
                        <Edit className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </TabsContent>
          </Tabs>
        </Card>
      </div>
    </div>
  )
}
