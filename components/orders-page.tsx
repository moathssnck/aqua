"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Separator } from "@/components/ui/separator"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Package, Search, Truck, CheckCircle, XCircle, Phone, MapPin, RotateCcw, Eye, Download } from "lucide-react"
import { useOrders } from "@/lib/orders"
import { useAuth } from "@/lib/auth"

const STATUS_CONFIG = {
  confirmed: {
    label: "مؤكد",
    color: "bg-blue-100 text-blue-800",
    icon: CheckCircle,
  },
  preparing: {
    label: "قيد التحضير",
    color: "bg-yellow-100 text-yellow-800",
    icon: Package,
  },
  "on-way": {
    label: "في الطريق",
    color: "bg-purple-100 text-purple-800",
    icon: Truck,
  },
  delivered: {
    label: "تم التسليم",
    color: "bg-green-100 text-green-800",
    icon: CheckCircle,
  },
  cancelled: {
    label: "ملغي",
    color: "bg-red-100 text-red-800",
    icon: XCircle,
  },
}

interface OrdersPageProps {
  onBack?: () => void
}

export function OrdersPage({ onBack }: OrdersPageProps) {
  const { orders, cancelOrder, updateOrderStatus } = useOrders()
  const { user } = useAuth()
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedOrder, setSelectedOrder] = useState<string | null>(null)
  const [activeTab, setActiveTab] = useState("all")

  // Filter orders based on user and search
  const userOrders = user ? orders.filter((order) => order.customer.email === user.email) : orders

  const filteredOrders = userOrders.filter((order) => {
    const matchesSearch =
      order.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      order.customer.name.toLowerCase().includes(searchQuery.toLowerCase())

    if (activeTab === "all") return matchesSearch
    if (activeTab === "active") return matchesSearch && !["delivered", "cancelled"].includes(order.status)
    if (activeTab === "completed") return matchesSearch && order.status === "delivered"

    return matchesSearch
  })

  const handleReorder = (order: any) => {
    // This would typically add items back to cart
    console.log("Reordering:", order.id)
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("ar-JO", {
      year: "numeric",
      month: "long",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    })
  }

  const getOrderProgress = (status: string) => {
    const steps = ["confirmed", "preparing", "on-way", "delivered"]
    const currentIndex = steps.indexOf(status)
    return ((currentIndex + 1) / steps.length) * 100
  }

  if (selectedOrder) {
    const order = orders.find((o) => o.id === selectedOrder)
    if (!order) return null

    return (
      <div className="px-6 py-6 pb-24">
        {/* Header */}
        <div className="flex items-center gap-3 mb-8">
          <Button variant="ghost" className="p-2 hover:bg-gray-100 rounded-full" onClick={() => setSelectedOrder(null)}>
            <Eye className="w-5 h-5" />
          </Button>
          <div>
            <h2 className="text-2xl font-bold text-gray-900">تفاصيل الطلب</h2>
            <p className="text-gray-600 text-sm">رقم الطلب: {order.id}</p>
          </div>
        </div>

        {/* Order Status */}
        <Card className="rounded-2xl shadow-lg border-0 mb-6">
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              <span className="flex items-center gap-2">
                <Package className="w-5 h-5 text-blue-600" />
                حالة الطلب
              </span>
              <Badge className={STATUS_CONFIG[order.status].color}>{STATUS_CONFIG[order.status].label}</Badge>
            </CardTitle>
          </CardHeader>
          <CardContent>
            {/* Progress Bar */}
            <div className="mb-6">
              <div className="w-full bg-gray-200 rounded-full h-2 mb-4">
                <div
                  className="bg-blue-600 h-2 rounded-full transition-all duration-500"
                  style={{ width: `${getOrderProgress(order.status)}%` }}
                />
              </div>

              {/* Status Timeline */}
              <div className="space-y-4">
                {["confirmed", "preparing", "on-way", "delivered"].map((status, index) => {
                  const config = STATUS_CONFIG[status as keyof typeof STATUS_CONFIG]
                  const isActive = order.status === status
                  const isCompleted = ["confirmed", "preparing", "on-way", "delivered"].indexOf(order.status) >= index

                  return (
                    <div key={status} className="flex items-center gap-4">
                      <div
                        className={`w-8 h-8 rounded-full flex items-center justify-center ${
                          isCompleted ? "bg-blue-600 text-white" : "bg-gray-200 text-gray-500"
                        } ${isActive ? "ring-4 ring-blue-200" : ""}`}
                      >
                        <config.icon className="w-4 h-4" />
                      </div>
                      <div className="flex-1">
                        <div className={`font-medium ${isCompleted ? "text-gray-900" : "text-gray-500"}`}>
                          {config.label}
                        </div>
                        {isActive && <div className="text-sm text-blue-600">جاري التنفيذ الآن</div>}
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>

            {/* Driver Info */}
            {order.status === "on-way" && order.driverInfo && (
              <div className="bg-blue-50 rounded-xl p-4 mt-4">
                <h4 className="font-medium mb-2 flex items-center gap-2">
                  <Truck className="w-4 h-4 text-blue-600" />
                  معلومات السائق
                </h4>
                <div className="space-y-2 text-sm">
                  <div>الاسم: {order.driverInfo.name}</div>
                  <div className="flex items-center gap-2">
                    <Phone className="w-3 h-3" />
                    {order.driverInfo.phone}
                  </div>
                  <div>المركبة: {order.driverInfo.vehicle}</div>
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Order Items */}
        <Card className="rounded-2xl shadow-lg border-0 mb-6">
          <CardHeader>
            <CardTitle>المنتجات المطلوبة</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {order.items.map((item) => (
                <div key={item.id} className="flex items-center gap-4 py-2">
                  <img
                    src={item.image || "/placeholder.svg"}
                    alt={item.name}
                    className="w-12 h-12 rounded-lg object-cover"
                  />
                  <div className="flex-1">
                    <div className="font-medium">{item.name}</div>
                    <div className="text-sm text-gray-600">الكمية: {item.qty}</div>
                  </div>
                  <div className="font-bold text-blue-600">
                    {(Number.parseFloat(item.price) * item.qty).toFixed(1)} JOD
                  </div>
                </div>
              ))}
            </div>

            <Separator className="my-4" />

            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span>المجموع الفرعي</span>
                <span>{order.payment.subtotal.toFixed(1)} JOD</span>
              </div>
              <div className="flex justify-between text-sm">
                <span>رسوم التوصيل</span>
                <span>{order.payment.deliveryFee === 0 ? "مجاني" : `${order.payment.deliveryFee} JOD`}</span>
              </div>
              {order.payment.discount > 0 && (
                <div className="flex justify-between text-sm text-green-600">
                  <span>الخصم</span>
                  <span>-{order.payment.discount.toFixed(1)} JOD</span>
                </div>
              )}
              <Separator />
              <div className="flex justify-between font-bold">
                <span>المجموع الكلي</span>
                <span className="text-blue-600">{order.payment.total.toFixed(1)} JOD</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Delivery Info */}
        <Card className="rounded-2xl shadow-lg border-0 mb-6">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <MapPin className="w-5 h-5 text-blue-600" />
              معلومات التوصيل
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <div className="font-medium">العنوان</div>
              <div className="text-gray-600">
                {order.address.full}, {order.address.area}, {order.address.city}
              </div>
            </div>
            <div>
              <div className="font-medium">العميل</div>
              <div className="text-gray-600">
                {order.customer.name} - {order.customer.phone}
              </div>
            </div>
            <div>
              <div className="font-medium">تاريخ الطلب</div>
              <div className="text-gray-600">{formatDate(order.createdAt)}</div>
            </div>
          </CardContent>
        </Card>

        {/* Action Buttons */}
        <div className="space-y-4">
          {order.status === "delivered" && (
            <Button
              onClick={() => handleReorder(order)}
              className="w-full bg-blue-600 hover:bg-blue-700 rounded-xl py-4"
            >
              <RotateCcw className="w-5 h-5 ml-2" />
              إعادة الطلب
            </Button>
          )}

          {!["delivered", "cancelled"].includes(order.status) && (
            <Button variant="destructive" onClick={() => cancelOrder(order.id)} className="w-full rounded-xl py-4">
              <XCircle className="w-5 h-5 ml-2" />
              إلغاء الطلب
            </Button>
          )}

          <Button variant="outline" className="w-full rounded-xl py-4 bg-transparent">
            <Download className="w-5 h-5 ml-2" />
            تحميل الفاتورة
          </Button>
        </div>
      </div>
    )
  }

  return (
    <div className="px-6 py-6 pb-24">
      {/* Header */}
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">طلباتي</h2>
        <p className="text-gray-600">تتبع وإدارة جميع طلباتك</p>
      </div>

      {/* Search and Filter */}
      <div className="mb-6 space-y-4">
        <div className="relative">
          <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
          <Input
            placeholder="البحث برقم الطلب أو اسم العميل..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pr-10 rounded-xl"
          />
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="all">جميع الطلبات</TabsTrigger>
            <TabsTrigger value="active">النشطة</TabsTrigger>
            <TabsTrigger value="completed">المكتملة</TabsTrigger>
          </TabsList>
        </Tabs>
      </div>

      {/* Orders List */}
      <div className="space-y-4">
        {filteredOrders.length === 0 ? (
          <Card className="rounded-2xl shadow-lg border-0 p-8 text-center">
            <Package className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h3 className="font-bold text-gray-900 mb-2">لا توجد طلبات</h3>
            <p className="text-gray-600">لم تقم بأي طلبات بعد</p>
          </Card>
        ) : (
          filteredOrders.map((order, index) => (
            <motion.div
              key={order.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Card
                className="rounded-2xl shadow-lg border-0 hover:shadow-xl transition-all duration-300 cursor-pointer"
                onClick={() => setSelectedOrder(order.id)}
              >
                <CardContent className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <div className="font-bold text-lg">طلب #{order.id.slice(-6)}</div>
                      <div className="text-sm text-gray-600">{formatDate(order.createdAt)}</div>
                    </div>
                    <Badge className={STATUS_CONFIG[order.status].color}>{STATUS_CONFIG[order.status].label}</Badge>
                  </div>

                  <div className="space-y-3">
                    {/* Items Preview */}
                    <div>
                      <div className="text-sm font-medium mb-2">المنتجات ({order.items.length})</div>
                      <div className="flex gap-2">
                        {order.items.slice(0, 3).map((item) => (
                          <img
                            key={item.id}
                            src={item.image || "/placeholder.svg"}
                            alt={item.name}
                            className="w-8 h-8 rounded object-cover"
                          />
                        ))}
                        {order.items.length > 3 && (
                          <div className="w-8 h-8 rounded bg-gray-100 flex items-center justify-center text-xs font-medium">
                            +{order.items.length - 3}
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Order Info */}
                    <div className="flex items-center justify-between text-sm">
                      <div className="flex items-center gap-2 text-gray-600">
                        <MapPin className="w-3 h-3" />
                        <span>
                          {order.address.area}, {order.address.city}
                        </span>
                      </div>
                      <div className="font-bold text-blue-600">{order.payment.total.toFixed(1)} JOD</div>
                    </div>

                    {/* Progress Bar for Active Orders */}
                    {!["delivered", "cancelled"].includes(order.status) && (
                      <div className="mt-3">
                        <div className="w-full bg-gray-200 rounded-full h-1.5">
                          <div
                            className="bg-blue-600 h-1.5 rounded-full transition-all duration-500"
                            style={{ width: `${getOrderProgress(order.status)}%` }}
                          />
                        </div>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))
        )}
      </div>
    </div>
  )
}
