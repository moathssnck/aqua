"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Separator } from "@/components/ui/separator"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  ChevronLeft,
  CreditCard,
  Truck,
  MapPin,
  Clock,
  CheckCircle,
  Gift,
  Wallet,
  Building2,
  Phone,
  Calendar,
  Package,
  Shield,
} from "lucide-react"

interface CheckoutFlowProps {
  items: any[]
  total: string
  onBack: () => void
  onOrderComplete: (orderData: any) => void
}

const DELIVERY_OPTIONS = [
  {
    id: "standard",
    name: "توصيل عادي",
    description: "خلال 2-4 ساعات",
    price: 0,
    icon: Truck,
  },
  {
    id: "express",
    name: "توصيل سريع",
    description: "خلال ساعة واحدة",
    price: 2,
    icon: Clock,
  },
  {
    id: "scheduled",
    name: "توصيل مجدول",
    description: "اختر الوقت المناسب",
    price: 1,
    icon: Calendar,
  },
]

const PAYMENT_METHODS = [
  {
    id: "card",
    name: "بطاقة ائتمان",
    description: "Visa, Mastercard, Mada",
    icon: CreditCard,
  },
  {
    id: "wallet",
    name: "محفظة رقمية",
    description: "Apple Pay, Google Pay",
    icon: Wallet,
  },
  {
    id: "cash",
    name: "الدفع عند التسليم",
    description: "نقداً أو بطاقة",
    icon: Building2,
  },
]

export function CheckoutFlow({ items, total, onBack, onOrderComplete }: CheckoutFlowProps) {
  const [step, setStep] = useState(1)
  const [formData, setFormData] = useState({
    // Customer Info
    fullName: "",
    phone: "",
    email: "",

    // Address
    address: "",
    city: "عمان",
    area: "",
    building: "",
    floor: "",
    apartment: "",
    notes: "",

    // Delivery
    deliveryOption: "standard",
    deliveryDate: "",
    deliveryTime: "",

    // Payment
    paymentMethod: "cash",
    promoCode: "",

    // Card Details (if needed)
    cardNumber: "",
    expiryDate: "",
    cvv: "",
    cardName: "",
  })

  const [promoApplied, setPromoApplied] = useState(false)
  const [promoDiscount, setPromoDiscount] = useState(0)
  const [loading, setLoading] = useState(false)

  const subtotal = Number.parseFloat(total)
  const deliveryFee = DELIVERY_OPTIONS.find((opt) => opt.id === formData.deliveryOption)?.price || 0
  const discount = promoApplied ? promoDiscount : 0
  const finalTotal = subtotal + deliveryFee - discount

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const applyPromoCode = () => {
    if (formData.promoCode === "WELCOME20") {
      setPromoApplied(true)
      setPromoDiscount(subtotal * 0.2)
    } else if (formData.promoCode === "SAVE10") {
      setPromoApplied(true)
      setPromoDiscount(10)
    }
  }

  const handleSubmitOrder = async () => {
    setLoading(true)

    // Simulate order processing
    await new Promise((resolve) => setTimeout(resolve, 2000))

    const orderData = {
      id: "AQ" + Date.now(),
      items,
      customer: {
        name: formData.fullName,
        phone: formData.phone,
        email: formData.email,
      },
      address: {
        full: formData.address,
        city: formData.city,
        area: formData.area,
        building: formData.building,
        floor: formData.floor,
        apartment: formData.apartment,
        notes: formData.notes,
      },
      delivery: {
        option: formData.deliveryOption,
        date: formData.deliveryDate,
        time: formData.deliveryTime,
        fee: deliveryFee,
      },
      payment: {
        method: formData.paymentMethod,
        subtotal,
        deliveryFee,
        discount,
        total: finalTotal,
      },
      status: "confirmed",
      createdAt: new Date().toISOString(),
    }

    setLoading(false)
    onOrderComplete(orderData)
  }

  const nextStep = () => setStep((prev) => Math.min(prev + 1, 4))
  const prevStep = () => setStep((prev) => Math.max(prev - 1, 1))

  return (
    <div className="px-6 py-6 pb-24">
      {/* Header */}
      <div className="flex items-center gap-3 mb-8">
        <Button variant="ghost" className="p-2 hover:bg-gray-100 rounded-full" onClick={onBack}>
          <ChevronLeft className="w-5 h-5" />
        </Button>
        <div>
          <h2 className="text-2xl font-bold text-gray-900">إتمام الطلب</h2>
          <p className="text-gray-600 text-sm">خطوة {step} من 4</p>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-2">
          {[1, 2, 3, 4].map((stepNum) => (
            <div
              key={stepNum}
              className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${
                stepNum <= step ? "bg-blue-600 text-white" : "bg-gray-200 text-gray-500"
              }`}
            >
              {stepNum < step ? <CheckCircle className="w-4 h-4" /> : stepNum}
            </div>
          ))}
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div
            className="bg-blue-600 h-2 rounded-full transition-all duration-300"
            style={{ width: `${(step / 4) * 100}%` }}
          />
        </div>
      </div>

      <AnimatePresence mode="wait">
        {/* Step 1: Customer Information */}
        {step === 1 && (
          <motion.div
            key="step1"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-6"
          >
            <Card className="rounded-2xl shadow-lg border-0">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Phone className="w-5 h-5 text-blue-600" />
                  معلومات التواصل
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label htmlFor="fullName">الاسم الكامل *</Label>
                  <Input
                    id="fullName"
                    value={formData.fullName}
                    onChange={(e) => handleInputChange("fullName", e.target.value)}
                    placeholder="أحمد محمد علي"
                    className="text-right rounded-xl"
                  />
                </div>
                <div>
                  <Label htmlFor="phone">رقم الهاتف *</Label>
                  <Input
                    id="phone"
                    value={formData.phone}
                    onChange={(e) => handleInputChange("phone", e.target.value)}
                    placeholder="07xxxxxxxx"
                    className="text-right rounded-xl"
                  />
                </div>
                <div>
                  <Label htmlFor="email">البريد الإلكتروني</Label>
                  <Input
                    id="email"
                    type="email"
                    value={formData.email}
                    onChange={(e) => handleInputChange("email", e.target.value)}
                    placeholder="ahmed@example.com"
                    className="text-right rounded-xl"
                  />
                </div>
              </CardContent>
            </Card>

            <Button
              onClick={nextStep}
              disabled={!formData.fullName || !formData.phone}
              className="w-full bg-blue-600 hover:bg-blue-700 rounded-xl py-4"
              size="lg"
            >
              التالي: عنوان التوصيل
            </Button>
          </motion.div>
        )}

        {/* Step 2: Delivery Address */}
        {step === 2 && (
          <motion.div
            key="step2"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-6"
          >
            <Card className="rounded-2xl shadow-lg border-0">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <MapPin className="w-5 h-5 text-blue-600" />
                  عنوان التوصيل
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="city">المدينة *</Label>
                    <Select value={formData.city} onValueChange={(value) => handleInputChange("city", value)}>
                      <SelectTrigger className="rounded-xl">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="عمان">عمان</SelectItem>
                        <SelectItem value="الزرقاء">الزرقاء</SelectItem>
                        <SelectItem value="إربد">إربد</SelectItem>
                        <SelectItem value="السلط">السلط</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="area">المنطقة *</Label>
                    <Input
                      id="area"
                      value={formData.area}
                      onChange={(e) => handleInputChange("area", e.target.value)}
                      placeholder="جبل الحسين"
                      className="text-right rounded-xl"
                    />
                  </div>
                </div>

                <div>
                  <Label htmlFor="address">العنوان التفصيلي *</Label>
                  <Input
                    id="address"
                    value={formData.address}
                    onChange={(e) => handleInputChange("address", e.target.value)}
                    placeholder="شارع الملك حسين، بجانب البنك العربي"
                    className="text-right rounded-xl"
                  />
                </div>

                <div className="grid grid-cols-3 gap-4">
                  <div>
                    <Label htmlFor="building">رقم المبنى</Label>
                    <Input
                      id="building"
                      value={formData.building}
                      onChange={(e) => handleInputChange("building", e.target.value)}
                      placeholder="123"
                      className="text-right rounded-xl"
                    />
                  </div>
                  <div>
                    <Label htmlFor="floor">الطابق</Label>
                    <Input
                      id="floor"
                      value={formData.floor}
                      onChange={(e) => handleInputChange("floor", e.target.value)}
                      placeholder="الثاني"
                      className="text-right rounded-xl"
                    />
                  </div>
                  <div>
                    <Label htmlFor="apartment">رقم الشقة</Label>
                    <Input
                      id="apartment"
                      value={formData.apartment}
                      onChange={(e) => handleInputChange("apartment", e.target.value)}
                      placeholder="4"
                      className="text-right rounded-xl"
                    />
                  </div>
                </div>

                <div>
                  <Label htmlFor="notes">ملاحظات إضافية</Label>
                  <Textarea
                    id="notes"
                    value={formData.notes}
                    onChange={(e) => handleInputChange("notes", e.target.value)}
                    placeholder="تعليمات خاصة للتوصيل..."
                    className="text-right rounded-xl"
                    rows={3}
                  />
                </div>
              </CardContent>
            </Card>

            <div className="flex gap-3">
              <Button variant="outline" onClick={prevStep} className="flex-1 rounded-xl py-4 bg-transparent">
                السابق
              </Button>
              <Button
                onClick={nextStep}
                disabled={!formData.address || !formData.area}
                className="flex-1 bg-blue-600 hover:bg-blue-700 rounded-xl py-4"
              >
                التالي: خيارات التوصيل
              </Button>
            </div>
          </motion.div>
        )}

        {/* Step 3: Delivery & Payment */}
        {step === 3 && (
          <motion.div
            key="step3"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-6"
          >
            {/* Delivery Options */}
            <Card className="rounded-2xl shadow-lg border-0">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Truck className="w-5 h-5 text-blue-600" />
                  خيارات التوصيل
                </CardTitle>
              </CardHeader>
              <CardContent>
                <RadioGroup
                  value={formData.deliveryOption}
                  onValueChange={(value) => handleInputChange("deliveryOption", value)}
                  className="space-y-3"
                >
                  {DELIVERY_OPTIONS.map((option) => (
                    <div key={option.id} className="flex items-center space-x-2 space-x-reverse">
                      <RadioGroupItem value={option.id} id={option.id} />
                      <Label htmlFor={option.id} className="flex-1 cursor-pointer">
                        <div className="flex items-center justify-between p-3 rounded-xl border hover:bg-gray-50">
                          <div className="flex items-center gap-3">
                            <option.icon className="w-5 h-5 text-blue-600" />
                            <div>
                              <div className="font-medium">{option.name}</div>
                              <div className="text-sm text-gray-600">{option.description}</div>
                            </div>
                          </div>
                          <div className="text-blue-600 font-bold">
                            {option.price === 0 ? "مجاني" : `${option.price} JOD`}
                          </div>
                        </div>
                      </Label>
                    </div>
                  ))}
                </RadioGroup>
              </CardContent>
            </Card>

            {/* Payment Methods */}
            <Card className="rounded-2xl shadow-lg border-0">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <CreditCard className="w-5 h-5 text-blue-600" />
                  طريقة الدفع
                </CardTitle>
              </CardHeader>
              <CardContent>
                <RadioGroup
                  value={formData.paymentMethod}
                  onValueChange={(value) => handleInputChange("paymentMethod", value)}
                  className="space-y-3"
                >
                  {PAYMENT_METHODS.map((method) => (
                    <div key={method.id} className="flex items-center space-x-2 space-x-reverse">
                      <RadioGroupItem value={method.id} id={method.id} />
                      <Label htmlFor={method.id} className="flex-1 cursor-pointer">
                        <div className="flex items-center gap-3 p-3 rounded-xl border hover:bg-gray-50">
                          <method.icon className="w-5 h-5 text-blue-600" />
                          <div>
                            <div className="font-medium">{method.name}</div>
                            <div className="text-sm text-gray-600">{method.description}</div>
                          </div>
                        </div>
                      </Label>
                    </div>
                  ))}
                </RadioGroup>
              </CardContent>
            </Card>

            {/* Promo Code */}
            <Card className="rounded-2xl shadow-lg border-0">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Gift className="w-5 h-5 text-blue-600" />
                  كود الخصم
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex gap-2">
                  <Input
                    value={formData.promoCode}
                    onChange={(e) => handleInputChange("promoCode", e.target.value)}
                    placeholder="أدخل كود الخصم"
                    className="text-right rounded-xl"
                    disabled={promoApplied}
                  />
                  <Button
                    onClick={applyPromoCode}
                    disabled={!formData.promoCode || promoApplied}
                    variant="outline"
                    className="rounded-xl bg-transparent"
                  >
                    تطبيق
                  </Button>
                </div>
                {promoApplied && (
                  <div className="mt-2 flex items-center gap-2 text-green-600">
                    <CheckCircle className="w-4 h-4" />
                    <span className="text-sm">تم تطبيق الخصم بنجاح!</span>
                  </div>
                )}
              </CardContent>
            </Card>

            <div className="flex gap-3">
              <Button variant="outline" onClick={prevStep} className="flex-1 rounded-xl py-4 bg-transparent">
                السابق
              </Button>
              <Button onClick={nextStep} className="flex-1 bg-blue-600 hover:bg-blue-700 rounded-xl py-4">
                التالي: مراجعة الطلب
              </Button>
            </div>
          </motion.div>
        )}

        {/* Step 4: Order Review */}
        {step === 4 && (
          <motion.div
            key="step4"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-6"
          >
            {/* Order Summary */}
            <Card className="rounded-2xl shadow-lg border-0">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Package className="w-5 h-5 text-blue-600" />
                  ملخص الطلب
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {items.map((item) => (
                  <div key={item.id} className="flex items-center justify-between py-2">
                    <div className="flex items-center gap-3">
                      <img
                        src={item.image || "/placeholder.svg"}
                        alt={item.name}
                        className="w-12 h-12 rounded-lg object-cover"
                      />
                      <div>
                        <div className="font-medium">{item.name}</div>
                        <div className="text-sm text-gray-600">الكمية: {item.qty}</div>
                      </div>
                    </div>
                    <div className="font-bold text-blue-600">
                      {(Number.parseFloat(item.price) * item.qty).toFixed(1)} JOD
                    </div>
                  </div>
                ))}

                <Separator />

                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span>المجموع الفرعي</span>
                    <span>{subtotal.toFixed(1)} JOD</span>
                  </div>
                  <div className="flex justify-between">
                    <span>رسوم التوصيل</span>
                    <span>{deliveryFee === 0 ? "مجاني" : `${deliveryFee} JOD`}</span>
                  </div>
                  {discount > 0 && (
                    <div className="flex justify-between text-green-600">
                      <span>الخصم</span>
                      <span>-{discount.toFixed(1)} JOD</span>
                    </div>
                  )}
                  <Separator />
                  <div className="flex justify-between text-lg font-bold">
                    <span>المجموع الكلي</span>
                    <span className="text-blue-600">{finalTotal.toFixed(1)} JOD</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Customer & Delivery Info */}
            <Card className="rounded-2xl shadow-lg border-0">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Shield className="w-5 h-5 text-blue-600" />
                  تفاصيل التوصيل
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div>
                  <div className="font-medium">العميل</div>
                  <div className="text-gray-600">
                    {formData.fullName} - {formData.phone}
                  </div>
                </div>
                <div>
                  <div className="font-medium">العنوان</div>
                  <div className="text-gray-600">
                    {formData.address}, {formData.area}, {formData.city}
                  </div>
                </div>
                <div>
                  <div className="font-medium">طريقة التوصيل</div>
                  <div className="text-gray-600">
                    {DELIVERY_OPTIONS.find((opt) => opt.id === formData.deliveryOption)?.name}
                  </div>
                </div>
                <div>
                  <div className="font-medium">طريقة الدفع</div>
                  <div className="text-gray-600">
                    {PAYMENT_METHODS.find((method) => method.id === formData.paymentMethod)?.name}
                  </div>
                </div>
              </CardContent>
            </Card>

            <div className="flex gap-3">
              <Button variant="outline" onClick={prevStep} className="flex-1 rounded-xl py-4 bg-transparent">
                السابق
              </Button>
              <Button
                onClick={handleSubmitOrder}
                disabled={loading}
                className="flex-1 bg-green-600 hover:bg-green-700 rounded-xl py-4"
              >
                {loading ? "جاري المعالجة..." : `تأكيد الطلب (${finalTotal.toFixed(1)} JOD)`}
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
