import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Users, Mail, FolderOpen, TrendingUp } from "lucide-react";

const AnalyticsDashboard = () => {
  const [stats, setStats] = useState({
    totalContacts: 0,
    newContacts: 0,
    totalProjects: 0,
    recentSubmissions: 0,
  });

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    // Get total contacts
    const { count: totalContacts } = await supabase
      .from('contacts' as any)
      .select('*', { count: 'exact', head: true });

    // Get new contacts
    const { count: newContacts } = await supabase
      .from('contacts' as any)
      .select('*', { count: 'exact', head: true })
      .eq('status', 'new');

    // Get total projects
    const { count: totalProjects } = await supabase
      .from('projects' as any)
      .select('*', { count: 'exact', head: true });

    // Get recent submissions (last 7 days)
    const sevenDaysAgo = new Date();
    sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);
    
    const { count: recentSubmissions } = await supabase
      .from('contacts' as any)
      .select('*', { count: 'exact', head: true })
      .gte('created_at', sevenDaysAgo.toISOString());

    setStats({
      totalContacts: totalContacts || 0,
      newContacts: newContacts || 0,
      totalProjects: totalProjects || 0,
      recentSubmissions: recentSubmissions || 0,
    });
  };

  const statCards = [
    {
      title: "Total Contacts",
      value: stats.totalContacts,
      icon: Users,
      color: "text-blue-500",
    },
    {
      title: "New Contacts",
      value: stats.newContacts,
      icon: Mail,
      color: "text-green-500",
    },
    {
      title: "Total Projects",
      value: stats.totalProjects,
      icon: FolderOpen,
      color: "text-purple-500",
    },
    {
      title: "Recent (7 days)",
      value: stats.recentSubmissions,
      icon: TrendingUp,
      color: "text-orange-500",
    },
  ];

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold">Analytics Overview</h2>
      
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
        {statCards.map((stat) => (
          <Card key={stat.title}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                {stat.title}
              </CardTitle>
              <stat.icon className={`h-4 w-4 ${stat.color}`} />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.value}</div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Quick Insights</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">Contact Response Rate</span>
              <span className="font-semibold">
                {stats.totalContacts > 0 
                  ? Math.round((1 - stats.newContacts / stats.totalContacts) * 100) 
                  : 0}%
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">Average Weekly Submissions</span>
              <span className="font-semibold">{stats.recentSubmissions}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">Projects Published</span>
              <span className="font-semibold">{stats.totalProjects}</span>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default AnalyticsDashboard;