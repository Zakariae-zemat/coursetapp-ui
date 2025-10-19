import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Bell, CheckCheck, Trash2, BookOpen, Award, MessageSquare, TrendingUp } from "lucide-react";

interface Notification {
  id: number;
  type: "course" | "achievement" | "message" | "system";
  title: string;
  message: string;
  time: string;
  read: boolean;
  icon: any;
}

const Notifications = () => {
  const [notifications, setNotifications] = useState<Notification[]>([
    {
      id: 1,
      type: "course",
      title: "New lesson available",
      message: "A new lesson has been added to 'Web Development Bootcamp'",
      time: "2 hours ago",
      read: false,
      icon: BookOpen,
    },
    {
      id: 2,
      type: "achievement",
      title: "Achievement unlocked!",
      message: "You've completed 5 courses this month",
      time: "5 hours ago",
      read: false,
      icon: Award,
    },
    {
      id: 3,
      type: "message",
      title: "New message from instructor",
      message: "Sarah Design replied to your question",
      time: "1 day ago",
      read: true,
      icon: MessageSquare,
    },
    {
      id: 4,
      type: "system",
      title: "Course recommendation",
      message: "Based on your interests, you might like 'Advanced React Patterns'",
      time: "2 days ago",
      read: true,
      icon: TrendingUp,
    },
  ]);

  const markAsRead = (id: number) => {
    setNotifications(notifications.map(n => 
      n.id === id ? { ...n, read: true } : n
    ));
  };

  const markAllAsRead = () => {
    setNotifications(notifications.map(n => ({ ...n, read: true })));
  };

  const deleteNotification = (id: number) => {
    setNotifications(notifications.filter(n => n.id !== id));
  };

  const unreadCount = notifications.filter(n => !n.read).length;

  const NotificationItem = ({ notification }: { notification: Notification }) => (
    <Card className={`${!notification.read ? 'border-primary/50 bg-primary/5' : ''}`}>
      <CardContent className="p-4">
        <div className="flex gap-4">
          <div className={`h-10 w-10 rounded-full flex items-center justify-center flex-shrink-0 ${
            !notification.read ? 'bg-primary/20' : 'bg-muted'
          }`}>
            <notification.icon className={`h-5 w-5 ${!notification.read ? 'text-primary' : 'text-muted-foreground'}`} />
          </div>
          
          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between gap-2 mb-1">
              <h3 className="font-semibold">{notification.title}</h3>
              {!notification.read && (
                <Badge variant="default" className="text-xs">New</Badge>
              )}
            </div>
            <p className="text-sm text-muted-foreground mb-2">{notification.message}</p>
            <div className="flex items-center justify-between">
              <span className="text-xs text-muted-foreground">{notification.time}</span>
              <div className="flex gap-2">
                {!notification.read && (
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => markAsRead(notification.id)}
                  >
                    <CheckCheck className="h-4 w-4" />
                  </Button>
                )}
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => deleteNotification(notification.id)}
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );

  return (
    <div className="min-h-screen bg-background">
      <div className="bg-gradient-hero py-12">
        <div className="container">
          <div className="flex items-center justify-between">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <Bell className="h-8 w-8 text-primary-foreground" />
                <h1 className="text-3xl md:text-4xl font-bold text-primary-foreground">
                  Notifications
                </h1>
                {unreadCount > 0 && (
                  <Badge className="bg-primary-foreground text-primary">
                    {unreadCount} new
                  </Badge>
                )}
              </div>
              <p className="text-lg text-primary-foreground/90">
                Stay updated with your learning activity
              </p>
            </div>
            {unreadCount > 0 && (
              <Button variant="secondary" onClick={markAllAsRead}>
                <CheckCheck className="mr-2 h-4 w-4" />
                Mark all as read
              </Button>
            )}
          </div>
        </div>
      </div>

      <div className="container py-8">
        <Tabs defaultValue="all" className="w-full">
          <TabsList>
            <TabsTrigger value="all">All ({notifications.length})</TabsTrigger>
            <TabsTrigger value="unread">Unread ({unreadCount})</TabsTrigger>
            <TabsTrigger value="course">Courses</TabsTrigger>
            <TabsTrigger value="achievement">Achievements</TabsTrigger>
          </TabsList>

          <TabsContent value="all" className="mt-6">
            <div className="space-y-4">
              {notifications.length === 0 ? (
                <div className="text-center py-12">
                  <Bell className="h-16 w-16 mx-auto mb-4 text-muted-foreground/50" />
                  <p className="text-lg text-muted-foreground">No notifications yet</p>
                </div>
              ) : (
                notifications.map(notification => (
                  <NotificationItem key={notification.id} notification={notification} />
                ))
              )}
            </div>
          </TabsContent>

          <TabsContent value="unread" className="mt-6">
            <div className="space-y-4">
              {notifications.filter(n => !n.read).map(notification => (
                <NotificationItem key={notification.id} notification={notification} />
              ))}
            </div>
          </TabsContent>

          <TabsContent value="course" className="mt-6">
            <div className="space-y-4">
              {notifications.filter(n => n.type === "course").map(notification => (
                <NotificationItem key={notification.id} notification={notification} />
              ))}
            </div>
          </TabsContent>

          <TabsContent value="achievement" className="mt-6">
            <div className="space-y-4">
              {notifications.filter(n => n.type === "achievement").map(notification => (
                <NotificationItem key={notification.id} notification={notification} />
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default Notifications;
