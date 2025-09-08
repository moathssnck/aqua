"use client";

import type React from "react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Users,
  ShoppingCart,
  DollarSign,
  TrendingUp,
  Clock,
  Eye,
  Edit,
  Download,
  Plus,
} from "lucide-react";
import { useAdmin } from "@/lib/admin";

function AdminLogin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const { loginAdmin } = useAdmin();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    const success = await loginAdmin(email, password);
    if (!success) {
      alert("بيانات الدخول غير صحيحة");
    }

    setIsLoading(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-cyan-50 flex items-center justify-center p-4">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <CardTitle className="text-2xl font-bold text-blue-900">
            لوحة الإدارة
          </CardTitle>
          <CardDescription>أكوا الطبيعية - نظام الإدارة</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <Input
                type="email"
                placeholder="البريد الإلكتروني"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="text-right"
                dir="rtl"
              />
            </div>
            <div>
              <Input
                type="password"
                placeholder="كلمة المرور"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="text-right"
                dir="rtl"
              />
            </div>
            <Button
              type="submit"
              className="w-full bg-blue-600 hover:bg-blue-700"
              disabled={isLoading}
            >
              {isLoading ? "جاري تسجيل الدخول..." : "تسجيل الدخول"}
            </Button>
          </form>
          <div className="mt-4 text-sm text-gray-600 text-center">
            <p>للتجربة: admin@aqua.com / admin123</p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

function StatsCards() {
  const { stats } = useAdmin();

  const statCards = [
    {
      title: "إجمالي الطلبات",
      value: stats.totalOrders.toLocaleString(),
      change: "+12%",
      icon: ShoppingCart,
      color: "text-blue-600",
    },
    {
      title: "طلبات اليوم",
      value: stats.todayOrders.toString(),
      change: "+5%",
      icon: Clock,
      color: "text-green-600",
    },
    {
      title: "إجمالي الإيرادات",
      value: `${stats.totalRevenue.toLocaleString()} ر.س`,
      change: "+18%",
      icon: DollarSign,
      color: "text-purple-600",
    },
    {
      title: "العملاء النشطون",
      value: stats.activeCustomers.toLocaleString(),
      change: "+8%",
      icon: Users,
      color: "text-orange-600",
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
      {statCards.map((stat, index) => (
        <Card key={index} className="hover:shadow-lg transition-shadow">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 mb-1">
                  {stat.title}
                </p>
                <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                <p className="text-sm text-green-600 mt-1">{stat.change}</p>
              </div>
              <div className={`p-3 rounded-full bg-gray-100 ${stat.color}`}>
                <stat.icon className="h-6 w-6" />
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}

function OrdersManagement() {
  const { getOrdersByStatus, updateOrderStatus } = useAdmin();
  const [selectedStatus, setSelectedStatus] = useState("pending");

  const orders = getOrdersByStatus(selectedStatus);

  const statusOptions = [
    {
      value: "pending",
      label: "قيد الانتظار",
      color: "bg-yellow-100 text-yellow-800",
    },
    { value: "confirmed", label: "مؤكد", color: "bg-blue-100 text-blue-800" },
    {
      value: "preparing",
      label: "قيد التحضير",
      color: "bg-orange-100 text-orange-800",
    },
    {
      value: "out_for_delivery",
      label: "في الطريق",
      color: "bg-purple-100 text-purple-800",
    },
    {
      value: "delivered",
      label: "تم التسليم",
      color: "bg-green-100 text-green-800",
    },
    { value: "cancelled", label: "ملغي", color: "bg-red-100 text-red-800" },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
        <h2 className="text-2xl font-bold text-gray-900">إدارة الطلبات</h2>
        <div className="flex gap-2">
          <Button variant="outline" size="sm">
            <Download className="h-4 w-4 ml-2" />
            تصدير
          </Button>
          <Button size="sm" className="bg-blue-600 hover:bg-blue-700">
            <Plus className="h-4 w-4 ml-2" />
            طلب جديد
          </Button>
        </div>
      </div>

      <div className="flex flex-wrap gap-2 mb-4">
        {statusOptions.map((status) => (
          <Button
            key={status.value}
            variant={selectedStatus === status.value ? "default" : "outline"}
            size="sm"
            onClick={() => setSelectedStatus(status.value)}
            className="text-sm"
          >
            {status.label}
          </Button>
        ))}
      </div>

      <Card>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b">
                <tr>
                  <th className="text-right p-4 font-semibold text-gray-900">
                    رقم الطلب
                  </th>
                  <th className="text-right p-4 font-semibold text-gray-900">
                    العميل
                  </th>
                  <th className="text-right p-4 font-semibold text-gray-900">
                    المنتجات
                  </th>
                  <th className="text-right p-4 font-semibold text-gray-900">
                    المبلغ
                  </th>
                  <th className="text-right p-4 font-semibold text-gray-900">
                    الحالة
                  </th>
                  <th className="text-right p-4 font-semibold text-gray-900">
                    الإجراءات
                  </th>
                </tr>
              </thead>
              <tbody>
                {orders.map((order) => (
                  <tr key={order.id} className="border-b hover:bg-gray-50">
                    <td className="p-4 font-medium text-blue-600">
                      {order.id}
                    </td>
                    <td className="p-4">{order.customer}</td>
                    <td className="p-4 text-sm text-gray-600">
                      {order.items.join(", ")}
                    </td>
                    <td className="p-4 font-semibold">{order.total} ر.س</td>
                    <td className="p-4">
                      <Badge
                        className={
                          statusOptions.find((s) => s.value === order.status)
                            ?.color
                        }
                      >
                        {
                          statusOptions.find((s) => s.value === order.status)
                            ?.label
                        }
                      </Badge>
                    </td>
                    <td className="p-4">
                      <div className="flex gap-2">
                        <Button variant="ghost" size="sm">
                          <Eye className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="sm">
                          <Edit className="h-4 w-4" />
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

function Analytics() {
  const { getRevenueData, getCustomerData } = useAdmin();

  const revenueData = getRevenueData();
  const customerData = getCustomerData();

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-gray-900">التحليلات والتقارير</h2>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="h-5 w-5 text-green-600" />
              الإيرادات الشهرية
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {revenueData.map((item, index) => (
                <div key={index} className="flex items-center justify-between">
                  <span className="text-sm font-medium">{item.month}</span>
                  <span className="text-lg font-bold text-green-600">
                    {item.revenue.toLocaleString()} ر.س
                  </span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Users className="h-5 w-5 text-blue-600" />
              نمو العملاء
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {customerData.map((item, index) => (
                <div key={index} className="flex items-center justify-between">
                  <span className="text-sm font-medium">{item.month}</span>
                  <span className="text-lg font-bold text-blue-600">
                    {item.customers.toLocaleString()} عميل
                  </span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">أفضل المنتجات</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-sm">مياه طبيعية 5 لتر</span>
                <span className="font-semibold">342 طلب</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm">مياه طبيعية 1.5 لتر</span>
                <span className="font-semibold">298 طلب</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm">مياه غازية</span>
                <span className="font-semibold">156 طلب</span>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-lg">المناطق الأكثر طلباً</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-sm">الرياض</span>
                <span className="font-semibold">45%</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm">جدة</span>
                <span className="font-semibold">28%</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm">الدمام</span>
                <span className="font-semibold">18%</span>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-lg">أوقات الذروة</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-sm">10:00 - 12:00</span>
                <span className="font-semibold">35%</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm">14:00 - 16:00</span>
                <span className="font-semibold">28%</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm">18:00 - 20:00</span>
                <span className="font-semibold">22%</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

export default function AdminDashboard() {
  const { adminUser, logoutAdmin } = useAdmin();

  if (!adminUser) {
    return <AdminLogin />;
  }

  return (
    <div className="min-h-screen bg-gray-50" dir="rtl">
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-4">
              <h1 className="text-xl font-bold text-blue-900">
                أكوا الطبيعية - الإدارة
              </h1>
            </div>
            <div className="flex items-center gap-4">
              <span className="text-sm text-gray-600">
                مرحباً، {adminUser.name}
              </span>
              <Button variant="outline" size="sm" onClick={logoutAdmin}>
                تسجيل الخروج
              </Button>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <StatsCards />

        <Tabs defaultValue="orders" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="orders">الطلبات</TabsTrigger>
            <TabsTrigger value="analytics">التحليلات</TabsTrigger>
            <TabsTrigger value="customers">العملاء</TabsTrigger>
            <TabsTrigger value="products">المنتجات</TabsTrigger>
          </TabsList>

          <TabsContent value="orders">
            <OrdersManagement />
          </TabsContent>

          <TabsContent value="analytics">
            <Analytics />
          </TabsContent>

          <TabsContent value="customers">
            <Card>
              <CardHeader>
                <CardTitle>إدارة العملاء</CardTitle>
                <CardDescription>عرض وإدارة بيانات العملاء</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  قريباً - نظام إدارة العملاء الشامل
                </p>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="products">
            <Card>
              <CardHeader>
                <CardTitle>إدارة المنتجات</CardTitle>
                <CardDescription>
                  إضافة وتعديل المنتجات والمخزون
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  قريباً - نظام إدارة المنتجات والمخزون
                </p>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}
