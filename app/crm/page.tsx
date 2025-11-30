import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Badge } from "@/components/ui/badge"
import { Filter, MoreHorizontal, Plus, Search } from "lucide-react"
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
  },
  {
    id: "2",
    name: "Sam Rivera",
    email: "sam@greenliving.co",
    phone: "(555) 234-5678",
    company: "Green Living Co",
    stage: "Lead",
    tags: ["B2B", "Sustainable"],
    lastContact: "2024-04-15",
  },
  {
    id: "3",
    name: "Taylor Kim",
    email: "taylor@earthwise.org",
    phone: "(555) 345-6789",
    company: "Earthwise Foundation",
    stage: "Prospect",
    tags: ["Non-profit", "Education"],
    lastContact: "2024-04-08",
  },
  {
    id: "4",
    name: "Jordan Patel",
    email: "jordan@sustainablefuture.com",
    phone: "(555) 456-7890",
    company: "Sustainable Future",
    stage: "Customer",
    tags: ["Consulting", "B2B"],
    lastContact: "2024-04-12",
  },
  {
    id: "5",
    name: "Casey Morgan",
    email: "casey@greentech.io",
    phone: "(555) 567-8901",
    company: "GreenTech",
    stage: "Lead",
    tags: ["Technology", "Startup"],
    lastContact: "2024-04-18",
  },
]

export default function CRMPage() {
  return (
    <div className="container mx-auto p-6">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-3xl font-bold mb-2">Contacts</h1>
          <p className="text-muted-foreground">Manage your eco-conscious customer relationships</p>
        </div>
        <Button className="bg-green-500 hover:bg-green-600">
          <Plus className="mr-2 h-4 w-4" /> Add Contact
        </Button>
      </div>

      <Card className="mb-6">
        <div className="p-4 flex flex-col sm:flex-row gap-4">
          <div className="relative flex-grow">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input type="search" placeholder="Search contacts..." className="pl-8" />
          </div>
          <Button variant="outline" className="flex gap-2">
            <Filter className="h-4 w-4" />
            Filters
          </Button>
        </div>
      </Card>

      <Card>
        <div className="rounded-md border">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Name</TableHead>
                <TableHead>Email</TableHead>
                <TableHead className="hidden md:table-cell">Phone</TableHead>
                <TableHead className="hidden md:table-cell">Company</TableHead>
                <TableHead>Stage</TableHead>
                <TableHead className="hidden md:table-cell">Tags</TableHead>
                <TableHead className="hidden md:table-cell">Last Contact</TableHead>
                <TableHead className="w-[50px]"></TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {contacts.map((contact) => (
                <TableRow key={contact.id}>
                  <TableCell className="font-medium">
                    <Link href={`/crm/${contact.id}`} className="hover:underline">
                      {contact.name}
                    </Link>
                  </TableCell>
                  <TableCell>{contact.email}</TableCell>
                  <TableCell className="hidden md:table-cell">{contact.phone}</TableCell>
                  <TableCell className="hidden md:table-cell">{contact.company}</TableCell>
                  <TableCell>
                    <Badge
                      variant={
                        contact.stage === "Customer"
                          ? "default"
                          : contact.stage === "Prospect"
                            ? "secondary"
                            : "outline"
                      }
                    >
                      {contact.stage}
                    </Badge>
                  </TableCell>
                  <TableCell className="hidden md:table-cell">
                    <div className="flex gap-1 flex-wrap">
                      {contact.tags.map((tag) => (
                        <Badge key={tag} variant="outline" className="bg-green-50">
                          {tag}
                        </Badge>
                      ))}
                    </div>
                  </TableCell>
                  <TableCell className="hidden md:table-cell">
                    {new Date(contact.lastContact).toLocaleDateString()}
                  </TableCell>
                  <TableCell>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" className="h-8 w-8 p-0">
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem>View details</DropdownMenuItem>
                        <DropdownMenuItem>Edit contact</DropdownMenuItem>
                        <DropdownMenuItem>Add note</DropdownMenuItem>
                        <DropdownMenuItem>Delete</DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </Card>
    </div>
  )
}
