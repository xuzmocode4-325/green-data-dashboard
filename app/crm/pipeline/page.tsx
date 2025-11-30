import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Plus, MoreHorizontal } from "lucide-react"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"

// Sample data
const pipelineStages = [
  {
    id: "lead",
    name: "Lead",
    contacts: [
      {
        id: "2",
        name: "Sam Rivera",
        company: "Green Living Co",
        value: "$5,000",
        tags: ["B2B", "Sustainable"],
      },
      {
        id: "5",
        name: "Casey Morgan",
        company: "GreenTech",
        value: "$7,500",
        tags: ["Technology", "Startup"],
      },
    ],
  },
  {
    id: "prospect",
    name: "Prospect",
    contacts: [
      {
        id: "3",
        name: "Taylor Kim",
        company: "Earthwise Foundation",
        value: "$3,200",
        tags: ["Non-profit", "Education"],
      },
    ],
  },
  {
    id: "negotiation",
    name: "Negotiation",
    contacts: [
      {
        id: "6",
        name: "Riley Smith",
        company: "Eco Solutions",
        value: "$12,000",
        tags: ["Manufacturing", "B2B"],
      },
    ],
  },
  {
    id: "customer",
    name: "Customer",
    contacts: [
      {
        id: "1",
        name: "Alex Johnson",
        company: "EcoShop",
        value: "$8,500",
        tags: ["Retail", "Eco-friendly"],
      },
      {
        id: "4",
        name: "Jordan Patel",
        company: "Sustainable Future",
        value: "$15,000",
        tags: ["Consulting", "B2B"],
      },
    ],
  },
]

export default function PipelinePage() {
  return (
    <div className="container mx-auto p-6">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-3xl font-bold mb-2">Pipeline</h1>
          <p className="text-muted-foreground">Track your sales pipeline and customer journey</p>
        </div>
        <Button className="bg-green-500 hover:bg-green-600">
          <Plus className="mr-2 h-4 w-4" /> Add Contact
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 overflow-x-auto pb-6">
        {pipelineStages.map((stage) => (
          <div key={stage.id} className="min-w-[300px]">
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-medium">{stage.name}</h3>
              <Badge variant="outline">{stage.contacts.length}</Badge>
            </div>

            <div className="space-y-3">
              {stage.contacts.map((contact) => (
                <Card key={contact.id} className="p-4">
                  <div className="flex justify-between items-start mb-2">
                    <h4 className="font-medium">{contact.name}</h4>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" className="h-8 w-8 p-0">
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem>View details</DropdownMenuItem>
                        <DropdownMenuItem>Edit contact</DropdownMenuItem>
                        <DropdownMenuItem>Move to Lead</DropdownMenuItem>
                        <DropdownMenuItem>Move to Prospect</DropdownMenuItem>
                        <DropdownMenuItem>Move to Negotiation</DropdownMenuItem>
                        <DropdownMenuItem>Move to Customer</DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>

                  <p className="text-sm text-muted-foreground mb-2">{contact.company}</p>
                  <div className="flex justify-between items-center">
                    <div className="flex flex-wrap gap-1">
                      {contact.tags.map((tag) => (
                        <Badge key={tag} variant="outline" className="text-xs bg-green-50">
                          {tag}
                        </Badge>
                      ))}
                    </div>
                    <p className="font-medium text-green-600">{contact.value}</p>
                  </div>
                </Card>
              ))}

              <Button
                variant="ghost"
                className="w-full border border-dashed border-muted-foreground/20 text-muted-foreground"
              >
                <Plus className="mr-2 h-4 w-4" /> Add Contact
              </Button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
