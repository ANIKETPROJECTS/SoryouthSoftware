import { useState } from "react";
import { Send, Phone, Mail, MessageSquare } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

//todo: remove mock functionality
const contacts = [
  { id: 1, name: "Ananya Joshi", phone: "+91 98765 43210", company: "Tech Park Pune" },
  { id: 2, name: "Vikram Mehta", phone: "+91 98234 56789", company: "Industrial Estate Mumbai" },
  { id: 3, name: "Priya Sharma", phone: "+91 97456 12345", company: "Residential Complex Nashik" },
  { id: 4, name: "Rajesh Yadav", phone: "+91 96543 78901", company: "Warehouse Nagpur" },
];

const templates = [
  { id: 1, name: "Proposal Sent", message: "Dear Customer, Your solar installation proposal has been sent. Please review and let us know if you have any questions." },
  { id: 2, name: "Installation Started", message: "Your solar installation project has begun! Our team will keep you updated on progress." },
  { id: 3, name: "Service Reminder", message: "This is a reminder for your upcoming AMC service. Our technician will visit on the scheduled date." },
];

const messages = [
  { id: 1, from: "me", text: "Hello Ananya, your proposal for 100kW solar rooftop is ready", time: "10:30 AM" },
  { id: 2, from: "customer", text: "Thank you! I'll review it today", time: "10:45 AM" },
  { id: 3, from: "me", text: "Please let me know if you need any clarifications", time: "10:46 AM" },
];

export default function CommunicationsPage() {
  const [selectedTemplate, setSelectedTemplate] = useState("");
  const [message, setMessage] = useState("");

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold tracking-tight">Customer Communication</h1>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <MessageSquare className="h-5 w-5 text-primary" />
              Send Message
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <label className="text-sm font-medium">Select Contact</label>
              <Select>
                <SelectTrigger data-testid="select-contact">
                  <SelectValue placeholder="Choose a contact" />
                </SelectTrigger>
                <SelectContent>
                  {contacts.map(contact => (
                    <SelectItem key={contact.id} value={contact.id.toString()}>
                      {contact.name} - {contact.phone}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">Message Template</label>
              <Select value={selectedTemplate} onValueChange={(value) => {
                setSelectedTemplate(value);
                const template = templates.find(t => t.id.toString() === value);
                if (template) setMessage(template.message);
              }}>
                <SelectTrigger data-testid="select-template">
                  <SelectValue placeholder="Choose a template" />
                </SelectTrigger>
                <SelectContent>
                  {templates.map(template => (
                    <SelectItem key={template.id} value={template.id.toString()}>
                      {template.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">Message</label>
              <Textarea 
                placeholder="Type your message here..." 
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                rows={6}
                data-testid="input-message"
              />
            </div>

            <div className="flex gap-2">
              <Button className="flex-1" data-testid="button-send-whatsapp">
                <Phone className="h-4 w-4 mr-2" />
                Send WhatsApp
              </Button>
              <Button variant="outline" className="flex-1" data-testid="button-send-email">
                <Mail className="h-4 w-4 mr-2" />
                Send Email
              </Button>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Recent Conversations</CardTitle>
          </CardHeader>
          <CardContent>
            <ScrollArea className="h-[400px] pr-4">
              <div className="space-y-4">
                {messages.map((msg) => (
                  <div
                    key={msg.id}
                    className={`flex gap-3 ${msg.from === "me" ? "flex-row-reverse" : ""}`}
                  >
                    <Avatar className="h-8 w-8">
                      <AvatarFallback className={msg.from === "me" ? "bg-primary text-primary-foreground" : "bg-muted"}>
                        {msg.from === "me" ? "Me" : "AJ"}
                      </AvatarFallback>
                    </Avatar>
                    <div className={`flex-1 ${msg.from === "me" ? "text-right" : ""}`}>
                      <div
                        className={`inline-block px-4 py-2 rounded-lg ${
                          msg.from === "me"
                            ? "bg-primary text-primary-foreground"
                            : "bg-muted"
                        }`}
                      >
                        <p className="text-sm">{msg.text}</p>
                      </div>
                      <p className="text-xs text-muted-foreground mt-1">{msg.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </ScrollArea>
            <div className="flex gap-2 mt-4">
              <Input placeholder="Type a message..." data-testid="input-chat-message" />
              <Button size="icon" data-testid="button-send-chat">
                <Send className="h-4 w-4" />
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Contact Book</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {contacts.map((contact) => (
              <div key={contact.id} className="flex items-center gap-3 p-3 rounded-lg border hover-elevate cursor-pointer" data-testid={`contact-${contact.id}`}>
                <Avatar>
                  <AvatarFallback className="bg-primary/10 text-primary">
                    {contact.name.split(' ').map(n => n[0]).join('')}
                  </AvatarFallback>
                </Avatar>
                <div className="flex-1 min-w-0">
                  <p className="font-medium truncate">{contact.name}</p>
                  <p className="text-sm text-muted-foreground font-mono">{contact.phone}</p>
                  <p className="text-xs text-muted-foreground truncate">{contact.company}</p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
