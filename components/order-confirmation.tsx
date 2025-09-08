"use client"

import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { CheckCircle, Package, Truck, MapPin, Phone, Mail, Download, Share2, Home } from "lucide-react"

interface OrderConfirmationProps {
  orderData: any
  onBackToHome: () => void
}

export function OrderConfirmation({ orderData, onBackToHome }: OrderConfirmationProps) {
  const handleDownloadReceipt = () => {
    // Mock download functionality
    console.log("Downloading receipt for order:", orderData.id)
  }

  const handleShareOrder = () => {
    // Mock share functionality
    if (navigator.share) {
      navigator.share({
        title: "طلب أكوا الطبيعية",
        text: `تم تأكيد طلبك رقم ${orderData.id}`,
        url: window.location.href,
      })
    }
  }

  return (
    <div className="px-6 py-6 pb-24">
      {/* Success Animation */}
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: "spring", duration: 0.6 }}
        className="text-center mb-8"
      >
        <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <CheckCircle className="w-12 h-12 text-green-600" />
        </div>
        <h1 className="text-2xl font-bold text-gray-900 mb-2">تم تأكيد طلبك بنجاح!</h1>
        <p className="text-gray-600">
          رقم الطلب: <span className="font-mono font-bold">{orderData.id}</span>
        </p>
      </motion.div>

      {/* Order Status */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
        <Card className="rounded-2xl shadow-lg border-0 mb-6">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Package className="w-5 h-5 text-blue-600" />
              حالة الطلب
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
                <div>
                  <div className="font-medium">تم تأكيد الطلب</div>
                  <div className="text-sm text-gray-600">سيتم التحضير خلال دقائق</div>
                </div>
              </div>
              <Badge className="bg-green-100 text-green-800">مؤكد</Badge>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Delivery Timeline */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
        <Card className="rounded-2xl shadow-lg border-0 mb-6">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Truck className="w-5 h-5 text-blue-600" />
              تتبع التوصيل
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center">
                  <CheckCircle className="w-4 h-4 text-white" />
                </div>
                <div className="flex-1">
                  <div className="font-medium">تم استلام الطلب</div>
                  <div className="text-sm text-gray-600">الآن</div>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center animate-pulse">
                  <Package className="w-4 h-4 text-white" />
                </div>
                <div className="flex-1">
                  <div className="font-medium">جاري التحضير</div>
                  <div className="text-sm text-gray-600">خلال 15 دقيقة</div>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-8 h-8 bg-gray-300 rounded-full flex items-center justify-center">
                  <Truck className="w-4 h-4 text-gray-600" />
                </div>
                <div className="flex-1">
                  <div className="font-medium text-gray-600">في الطريق</div>
                  <div className="text-sm text-gray-500">خلال ساعة</div>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-8 h-8 bg-gray-300 rounded-full flex items-center justify-center">
                  <CheckCircle className="w-4 h-4 text-gray-600" />
                </div>
                <div className="flex-1">
                  <div className="font-medium text-gray-600">تم التسليم</div>
                  <div className="text-sm text-gray-500">خلال ساعتين</div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Order Details */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}>
        <Card className="rounded-2xl shadow-lg border-0 mb-6">
          <CardHeader>
            <CardTitle>تفاصيل الطلب</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {/* Items */}
            <div>
              <h4 className="font-medium mb-3">المنتجات</h4>
              <div className="space-y-2">
                {orderData.items.map((item: any) => (
                  <div key={item.id} className="flex items-center justify-between py-2">
                    <div className="flex items-center gap-3">
                      <img
                        src={item.image || "/placeholder.svg"}
                        alt={item.name}
                        className="w-10 h-10 rounded-lg object-cover"
                      />
                      <div>
                        <div className="font-medium text-sm">{item.name}</div>
                        <div className="text-xs text-gray-600">الكمية: {item.qty}</div>
                      </div>
                    </div>
                    <div className="text-sm font-bold text-blue-600">
                      {(Number.parseFloat(item.price) * item.qty).toFixed(1)} JOD
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <Separator />

            {/* Customer Info */}
            <div>
              <h4 className="font-medium mb-3">معلومات العميل</h4>
              <div className="space-y-2 text-sm">
                <div className="flex items-center gap-2">
                  <Phone className="w-4 h-4 text-gray-500" />
                  <span>
                    {orderData.customer.name} - {orderData.customer.phone}
                  </span>
                </div>
                {orderData.customer.email && (
                  <div className="flex items-center gap-2">
                    <Mail className="w-4 h-4 text-gray-500" />
                    <span>{orderData.customer.email}</span>
                  </div>
                )}
              </div>
            </div>

            <Separator />

            {/* Delivery Address */}
            <div>
              <h4 className="font-medium mb-3">عنوان التوصيل</h4>
              <div className="flex items-start gap-2 text-sm">
                <MapPin className="w-4 h-4 text-gray-500 mt-0.5" />
                <div>
                  <div>{orderData.address.full}</div>
                  <div className="text-gray-600">
                    {orderData.address.area}, {orderData.address.city}
                  </div>
                  {orderData.address.notes && (
                    <div className="text-gray-500 mt-1">ملاحظات: {orderData.address.notes}</div>
                  )}
                </div>
              </div>
            </div>

            <Separator />

            {/* Payment Summary */}
            <div>
              <h4 className="font-medium mb-3">ملخص الدفع</h4>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span>المجموع الفرعي</span>
                  <span>{orderData.payment.subtotal.toFixed(1)} JOD</span>
                </div>
                <div className="flex justify-between">
                  <span>رسوم التوصيل</span>
                  <span>{orderData.payment.deliveryFee === 0 ? "مجاني" : `${orderData.payment.deliveryFee} JOD`}</span>
                </div>
                {orderData.payment.discount > 0 && (
                  <div className="flex justify-between text-green-600">
                    <span>الخصم</span>
                    <span>-{orderData.payment.discount.toFixed(1)} JOD</span>
                  </div>
                )}
                <Separator />
                <div className="flex justify-between font-bold">
                  <span>المجموع الكلي</span>
                  <span className="text-blue-600">{orderData.payment.total.toFixed(1)} JOD</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Action Buttons */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="space-y-4"
      >
        <div className="grid grid-cols-2 gap-4">
          <Button variant="outline" onClick={handleDownloadReceipt} className="rounded-xl py-4 bg-transparent">
            <Download className="w-4 h-4 ml-2" />
            تحميل الفاتورة
          </Button>
          <Button variant="outline" onClick={handleShareOrder} className="rounded-xl py-4 bg-transparent">
            <Share2 className="w-4 h-4 ml-2" />
            مشاركة الطلب
          </Button>
        </div>

        <Button onClick={onBackToHome} className="w-full bg-blue-600 hover:bg-blue-700 rounded-xl py-4" size="lg">
          <Home className="w-5 h-5 ml-2" />
          العودة للرئيسية
        </Button>
      </motion.div>
    </div>
  )
}
