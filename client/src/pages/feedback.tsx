import { Star } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";

//todo: remove mock functionality
const feedbacks = [
  { id: 1, customer: "Ananya Joshi", rating: 5, comment: "Excellent service! The installation was completed on time and the team was very professional.", date: "2024-12-20", project: "100kW Rooftop - Pune" },
  { id: 2, customer: "Vikram Mehta", rating: 4, comment: "Great experience overall. Would recommend to others.", date: "2024-12-18", project: "250kW Industrial - Mumbai" },
  { id: 3, customer: "Priya Sharma", rating: 5, comment: "Very satisfied with the quality of work and after-sales support.", date: "2024-12-15", project: "75kW Residential - Nashik" },
  { id: 4, customer: "Rajesh Yadav", rating: 4, comment: "Good service, minor delays but overall satisfied.", date: "2024-12-12", project: "150kW Ground Mount - Nagpur" },
];

const avgRating = (feedbacks.reduce((sum, fb) => sum + fb.rating, 0) / feedbacks.length).toFixed(1);

export default function FeedbackPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold tracking-tight">Customer Feedback & Ratings</h1>

      <div className="grid gap-6 md:grid-cols-3">
        <Card className="border-t-4 border-t-chart-1">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-sm font-medium text-muted-foreground uppercase">Average Rating</h3>
              <Star className="h-5 w-5 text-chart-2 fill-chart-2" />
            </div>
            <p className="text-3xl font-bold" data-testid="stat-avg-rating">{avgRating}/5</p>
            <div className="flex gap-1 mt-2">
              {[1, 2, 3, 4, 5].map((star) => (
                <Star
                  key={star}
                  className={`h-5 w-5 ${
                    star <= Math.round(parseFloat(avgRating))
                      ? "text-chart-2 fill-chart-2"
                      : "text-muted-foreground"
                  }`}
                />
              ))}
            </div>
          </CardContent>
        </Card>
        <Card className="border-t-4 border-t-chart-3">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-sm font-medium text-muted-foreground uppercase">Total Reviews</h3>
              <Star className="h-5 w-5 text-chart-3" />
            </div>
            <p className="text-3xl font-bold" data-testid="stat-total-reviews">{feedbacks.length}</p>
          </CardContent>
        </Card>
        <Card className="border-t-4 border-t-chart-1">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-sm font-medium text-muted-foreground uppercase">5-Star Reviews</h3>
              <Star className="h-5 w-5 text-chart-1 fill-chart-1" />
            </div>
            <p className="text-3xl font-bold" data-testid="stat-five-star">
              {feedbacks.filter(fb => fb.rating === 5).length}
            </p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Submit Feedback</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label>Your Rating</Label>
            <div className="flex gap-2">
              {[1, 2, 3, 4, 5].map((star) => (
                <Star
                  key={star}
                  className="h-8 w-8 cursor-pointer text-muted-foreground hover:text-chart-2 hover:fill-chart-2 transition-colors"
                  data-testid={`star-rating-${star}`}
                  onClick={() => console.log(`Rating selected: ${star}`)}
                />
              ))}
            </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor="feedback-comment">Your Feedback</Label>
            <Textarea
              id="feedback-comment"
              placeholder="Share your experience with us..."
              rows={4}
              data-testid="input-feedback-comment"
            />
          </div>
          <Button data-testid="button-submit-feedback">Submit Feedback</Button>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Customer Reviews</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {feedbacks.map((feedback) => (
            <div key={feedback.id} className="p-4 border rounded-lg hover-elevate" data-testid={`feedback-${feedback.id}`}>
              <div className="flex items-start gap-4">
                <Avatar>
                  <AvatarFallback className="bg-primary/10 text-primary">
                    {feedback.customer.split(' ').map(n => n[0]).join('')}
                  </AvatarFallback>
                </Avatar>
                <div className="flex-1">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <h3 className="font-semibold">{feedback.customer}</h3>
                      <p className="text-sm text-muted-foreground">{feedback.project}</p>
                    </div>
                    <div className="flex gap-1">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <Star
                          key={star}
                          className={`h-4 w-4 ${
                            star <= feedback.rating
                              ? "text-chart-2 fill-chart-2"
                              : "text-muted-foreground"
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                  <p className="text-sm mb-2">{feedback.comment}</p>
                  <p className="text-xs text-muted-foreground">
                    {new Date(feedback.date).toLocaleDateString("en-IN", {
                      day: 'numeric',
                      month: 'long',
                      year: 'numeric'
                    })}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
