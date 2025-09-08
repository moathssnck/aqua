"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Switch } from "@/components/ui/switch"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import {
  User,
  MapPin,
  Gift,
  ChevronLeft,
  Edit,
  Plus,
  Trash2,
  Star,
  Crown,
  Bell,
  Clock,
  Award,
  Target,
} from "lucide-react"
import { useAuth } from "@/lib/auth"
import { useUserProfile } from "@/lib/user-profile"
import { useOrders } from "@/lib/orders"

interface ProfilePageProps {
  onBack?: () => void
}

export function ProfilePage({ onBack }: ProfilePageProps) {
  const { user } = useAuth()
  const {
    profile,
    updatePersonalInfo,
    addAddress,
    updateAddress,
    deleteAddress,
    setDefaultAddress,
    updatePreferences,
    initializeProfile,
  } = useUserProfile()
  const { orders } = useOrders()
  const [activeTab, setActiveTab] = useState("profile")
  const [editingAddress, setEditingAddress] = useState<string | null>(null)
  const [showAddAddress, setShowAddAddress] = useState(false)
  const [addressForm, setAddressForm] = useState({
    name: "",
    fullAddress: "",
    city: "عمان",
    area: "",
    building: "",
    floor: "",
    apartment: "",
    notes: "",
    isDefault: false,
  })

  // Initialize profile when user logs in
  useEffect(() => {
    if (user?.email && !profile) {
      initializeProfile(user.email)
    }
  }, [user, profile, initializeProfile])

  // Calculate user stats from orders
  const userOrders = user ? orders.filter((order) => order.customer.email === user.email) : []
  const totalSpent = userOrders.reduce((sum, order) => sum + order.payment.total, 0)
  const completedOrders = userOrders.filter((order) => order.status === "delivered").length

  const handlePersonalInfoSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const formData = new FormData(e.currentTarget)
    updatePersonalInfo({
      firstName: formData.get("firstName") as string,
      lastName: formData.get("lastName") as string,
      phone: formData.get("phone") as string,
      dateOfBirth: formData.get("dateOfBirth") as string,
      gender: formData.get("gender") as "male" | "female",
    })
  }

  const handleAddressSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (editingAddress) {
      updateAddress(editingAddress, addressForm)
      setEditingAddress(null)
    } else {
      addAddress(addressForm)
    }
    setAddressForm({
      name: "",
      fullAddress: "",
      city: "عمان",
      area: "",
      building: "",
      floor: "",
      apartment: "",
      notes: "",
      isDefault: false,
    })
    setShowAddAddress(false)
  }

  const getLoyaltyTier = (points: number) => {
    if (points >= 1000) return { name: "الماسي", color: "text-purple-600", icon: Crown }
    if (points >= 500) return { name: "الذهبي", color: "text-yellow-600", icon: Award }
    if (points >= 200) return { name: "الفضي", color: "text-gray-600", icon: Star }
    return { name: "البرونزي", color: "text-orange-600", icon: Target }
  }

  if (!user || !profile) {
    return (
      <div className="px-6 py-6 pb-24">
        <div className="text-center py-12">
          <User className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <h3 className="font-bold text-gray-900 mb-2">يرجى تسجيل الدخول</h3>
          <p className="text-gray-600">سجل دخولك لعرض ملفك الشخصي</p>
        </div>
      </div>
    )
  }

  const loyaltyTier = getLoyaltyTier(profile.loyaltyPoints)

  return (
    <div className="px-6 py-6 pb-24">
      {/* Header */}
      <div className="flex items-center gap-3 mb-8">
        {onBack && (
          <Button variant="ghost" className="p-2 hover:bg-gray-100 rounded-full" onClick={onBack}>
            <ChevronLeft className="w-5 h-5" />
          </Button>
        )}
        <div>
          <h2 className="text-2xl font-bold text-gray-900">الملف الشخصي</h2>
          <p className="text-gray-600 text-sm">إدارة معلوماتك الشخصية وتفضيلاتك</p>
        </div>
      </div>

      {/* Profile Summary */}
      <Card className="rounded-2xl shadow-lg border-0 mb-6">
        <CardContent className="p-6">
          <div className="flex items-center gap-4 mb-4">
            {user.photo ? (
              <img
                src={user.photo || "/placeholder.svg"}
                alt={user.name || "المستخدم"}
                className="w-16 h-16 rounded-full border-4 border-blue-100"
              />
            ) : (
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center">
                <User className="w-8 h-8 text-blue-600" />
              </div>
            )}
            <div className="flex-1">
              <h3 className="font-bold text-xl text-gray-900">
                {profile.personalInfo.firstName && profile.personalInfo.lastName
                  ? `${profile.personalInfo.firstName} ${profile.personalInfo.lastName}`
                  : user.name || user.email}
              </h3>
              <p className="text-gray-600">{user.email}</p>
              <div className="flex items-center gap-2 mt-2">
                <loyaltyTier.icon className={`w-4 h-4 ${loyaltyTier.color}`} />
                <Badge variant="secondary" className={loyaltyTier.color}>
                  {loyaltyTier.name}
                </Badge>
                <span className="text-sm text-gray-600">{profile.loyaltyPoints} نقطة</span>
              </div>
            </div>
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-3 gap-4 pt-4 border-t">
            <div className="text-center">
              <div className="text-2xl font-bold text-blue-600">{completedOrders}</div>
              <div className="text-xs text-gray-600">طلب مكتمل</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-green-600">{totalSpent.toFixed(1)}</div>
              <div className="text-xs text-gray-600">إجمالي الإنفاق (JOD)</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-purple-600">{profile.loyaltyPoints}</div>
              <div className="text-xs text-gray-600">نقاط الولاء</div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid w-full grid-cols-4 mb-6">
          <TabsTrigger value="profile">المعلومات</TabsTrigger>
          <TabsTrigger value="addresses">العناوين</TabsTrigger>
          <TabsTrigger value="preferences">التفضيلات</TabsTrigger>
          <TabsTrigger value="loyalty">الولاء</TabsTrigger>
        </TabsList>

        {/* Personal Information Tab */}
        <TabsContent value="profile">
          <Card className="rounded-2xl shadow-lg border-0">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <User className="w-5 h-5 text-blue-600" />
                المعلومات الشخصية
              </CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handlePersonalInfoSubmit} className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="firstName">الاسم الأول</Label>
                    <Input
                      id="firstName"
                      name="firstName"
                      defaultValue={profile.personalInfo.firstName}
                      placeholder="أحمد"
                      className="rounded-xl"
                    />
                  </div>
                  <div>
                    <Label htmlFor="lastName">اسم العائلة</Label>
                    <Input
                      id="lastName"
                      name="lastName"
                      defaultValue={profile.personalInfo.lastName}
                      placeholder="محمد"
                      className="rounded-xl"
                    />
                  </div>
                </div>

                <div>
                  <Label htmlFor="phone">رقم الهاتف</Label>
                  <Input
                    id="phone"
                    name="phone"
                    defaultValue={profile.personalInfo.phone}
                    placeholder="07xxxxxxxx"
                    className="rounded-xl"
                  />
                </div>

                <div>
                  <Label htmlFor="dateOfBirth">تاريخ الميلاد</Label>
                  <Input
                    id="dateOfBirth"
                    name="dateOfBirth"
                    type="date"
                    defaultValue={profile.personalInfo.dateOfBirth}
                    className="rounded-xl"
                  />
                </div>

                <div>
                  <Label htmlFor="gender">الجنس</Label>
                  <Select name="gender" defaultValue={profile.personalInfo.gender}>
                    <SelectTrigger className="rounded-xl">
                      <SelectValue placeholder="اختر الجنس" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="male">ذكر</SelectItem>
                      <SelectItem value="female">أنثى</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <Button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 rounded-xl">
                  حفظ التغييرات
                </Button>
              </form>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Addresses Tab */}
        <TabsContent value="addresses">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-bold text-lg">عناويني المحفوظة</h3>
              <Dialog open={showAddAddress} onOpenChange={setShowAddAddress}>
                <DialogTrigger asChild>
                  <Button className="bg-blue-600 hover:bg-blue-700 rounded-xl">
                    <Plus className="w-4 h-4 ml-2" />
                    إضافة عنوان
                  </Button>
                </DialogTrigger>
                <DialogContent className="max-w-md">
                  <DialogHeader>
                    <DialogTitle>{editingAddress ? "تعديل العنوان" : "إضافة عنوان جديد"}</DialogTitle>
                  </DialogHeader>
                  <form onSubmit={handleAddressSubmit} className="space-y-4">
                    <div>
                      <Label htmlFor="addressName">اسم العنوان</Label>
                      <Input
                        id="addressName"
                        value={addressForm.name}
                        onChange={(e) => setAddressForm({ ...addressForm, name: e.target.value })}
                        placeholder="المنزل، العمل، إلخ"
                        className="rounded-xl"
                        required
                      />
                    </div>

                    <div>
                      <Label htmlFor="fullAddress">العنوان الكامل</Label>
                      <Textarea
                        id="fullAddress"
                        value={addressForm.fullAddress}
                        onChange={(e) => setAddressForm({ ...addressForm, fullAddress: e.target.value })}
                        placeholder="شارع الملك حسين، بجانب البنك العربي"
                        className="rounded-xl"
                        required
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="city">المدينة</Label>
                        <Select
                          value={addressForm.city}
                          onValueChange={(value) => setAddressForm({ ...addressForm, city: value })}
                        >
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
                        <Label htmlFor="area">المنطقة</Label>
                        <Input
                          id="area"
                          value={addressForm.area}
                          onChange={(e) => setAddressForm({ ...addressForm, area: e.target.value })}
                          placeholder="جبل الحسين"
                          className="rounded-xl"
                          required
                        />
                      </div>
                    </div>

                    <div className="flex items-center space-x-2 space-x-reverse">
                      <Switch
                        id="isDefault"
                        checked={addressForm.isDefault}
                        onCheckedChange={(checked) => setAddressForm({ ...addressForm, isDefault: checked })}
                      />
                      <Label htmlFor="isDefault">جعل هذا العنوان الافتراضي</Label>
                    </div>

                    <div className="flex gap-2">
                      <Button type="submit" className="flex-1 bg-blue-600 hover:bg-blue-700 rounded-xl">
                        {editingAddress ? "تحديث" : "إضافة"}
                      </Button>
                      <Button
                        type="button"
                        variant="outline"
                        onClick={() => {
                          setShowAddAddress(false)
                          setEditingAddress(null)
                          setAddressForm({
                            name: "",
                            fullAddress: "",
                            city: "عمان",
                            area: "",
                            building: "",
                            floor: "",
                            apartment: "",
                            notes: "",
                            isDefault: false,
                          })
                        }}
                        className="rounded-xl bg-transparent"
                      >
                        إلغاء
                      </Button>
                    </div>
                  </form>
                </DialogContent>
              </Dialog>
            </div>

            {profile.addresses.length === 0 ? (
              <Card className="rounded-2xl shadow-lg border-0 p-8 text-center">
                <MapPin className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <h3 className="font-bold text-gray-900 mb-2">لا توجد عناوين محفوظة</h3>
                <p className="text-gray-600">أضف عنواناً لتسهيل عملية الطلب</p>
              </Card>
            ) : (
              <div className="space-y-4">
                {profile.addresses.map((address) => (
                  <Card key={address.id} className="rounded-2xl shadow-lg border-0">
                    <CardContent className="p-4">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-2">
                            <h4 className="font-bold">{address.name}</h4>
                            {address.isDefault && <Badge className="bg-blue-100 text-blue-800">افتراضي</Badge>}
                          </div>
                          <p className="text-gray-600 text-sm mb-1">{address.fullAddress}</p>
                          <p className="text-gray-500 text-xs">
                            {address.area}, {address.city}
                          </p>
                        </div>
                        <div className="flex gap-2">
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => {
                              setEditingAddress(address.id)
                              setAddressForm({
                                name: address.name,
                                fullAddress: address.fullAddress,
                                city: address.city,
                                area: address.area,
                                building: address.building || "",
                                floor: address.floor || "",
                                apartment: address.apartment || "",
                                notes: address.notes || "",
                                isDefault: address.isDefault,
                              })
                              setShowAddAddress(true)
                            }}
                            className="rounded-full bg-transparent"
                          >
                            <Edit className="w-3 h-3" />
                          </Button>
                          <Button
                            size="sm"
                            variant="destructive"
                            onClick={() => deleteAddress(address.id)}
                            className="rounded-full"
                          >
                            <Trash2 className="w-3 h-3" />
                          </Button>
                        </div>
                      </div>
                      {!address.isDefault && (
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => setDefaultAddress(address.id)}
                          className="mt-2 rounded-xl bg-transparent"
                        >
                          جعل افتراضي
                        </Button>
                      )}
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </div>
        </TabsContent>

        {/* Preferences Tab */}
        <TabsContent value="preferences">
          <div className="space-y-6">
            {/* Notifications */}
            <Card className="rounded-2xl shadow-lg border-0">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Bell className="w-5 h-5 text-blue-600" />
                  الإشعارات
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="font-medium">تحديثات الطلبات</div>
                    <div className="text-sm text-gray-600">إشعارات حالة الطلب والتوصيل</div>
                  </div>
                  <Switch
                    checked={profile.preferences.notifications.orderUpdates}
                    onCheckedChange={(checked) =>
                      updatePreferences({
                        notifications: {
                          ...profile.preferences.notifications,
                          orderUpdates: checked,
                        },
                      })
                    }
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <div className="font-medium">العروض والخصومات</div>
                    <div className="text-sm text-gray-600">إشعارات العروض الخاصة</div>
                  </div>
                  <Switch
                    checked={profile.preferences.notifications.promotions}
                    onCheckedChange={(checked) =>
                      updatePreferences({
                        notifications: {
                          ...profile.preferences.notifications,
                          promotions: checked,
                        },
                      })
                    }
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <div className="font-medium">الرسائل النصية</div>
                    <div className="text-sm text-gray-600">إشعارات SMS</div>
                  </div>
                  <Switch
                    checked={profile.preferences.notifications.sms}
                    onCheckedChange={(checked) =>
                      updatePreferences({
                        notifications: {
                          ...profile.preferences.notifications,
                          sms: checked,
                        },
                      })
                    }
                  />
                </div>
              </CardContent>
            </Card>

            {/* Delivery Preferences */}
            <Card className="rounded-2xl shadow-lg border-0">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Clock className="w-5 h-5 text-blue-600" />
                  تفضيلات التوصيل
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label htmlFor="preferredTime">الوقت المفضل للتوصيل</Label>
                  <Select
                    value={profile.preferences.delivery.preferredTime}
                    onValueChange={(value) =>
                      updatePreferences({
                        delivery: {
                          ...profile.preferences.delivery,
                          preferredTime: value,
                        },
                      })
                    }
                  >
                    <SelectTrigger className="rounded-xl">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="anytime">أي وقت</SelectItem>
                      <SelectItem value="morning">صباحاً (8-12)</SelectItem>
                      <SelectItem value="afternoon">بعد الظهر (12-6)</SelectItem>
                      <SelectItem value="evening">مساءً (6-10)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label htmlFor="specialInstructions">تعليمات خاصة</Label>
                  <Textarea
                    id="specialInstructions"
                    value={profile.preferences.delivery.specialInstructions}
                    onChange={(e) =>
                      updatePreferences({
                        delivery: {
                          ...profile.preferences.delivery,
                          specialInstructions: e.target.value,
                        },
                      })
                    }
                    placeholder="تعليمات خاصة للتوصيل..."
                    className="rounded-xl"
                  />
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Loyalty Tab */}
        <TabsContent value="loyalty">
          <div className="space-y-6">
            {/* Loyalty Status */}
            <Card className="rounded-2xl shadow-lg border-0 bg-gradient-to-r from-blue-500 to-purple-600 text-white">
              <CardContent className="p-6">
                <div className="flex items-center gap-4 mb-4">
                  <loyaltyTier.icon className="w-12 h-12" />
                  <div>
                    <h3 className="text-2xl font-bold">{loyaltyTier.name}</h3>
                    <p className="text-blue-100">مستوى العضوية الحالي</p>
                  </div>
                </div>
                <div className="text-3xl font-bold mb-2">{profile.loyaltyPoints} نقطة</div>
                <p className="text-blue-100">
                  {profile.loyaltyPoints < 200 && `${200 - profile.loyaltyPoints} نقطة للوصول للمستوى الفضي`}
                  {profile.loyaltyPoints >= 200 &&
                    profile.loyaltyPoints < 500 &&
                    `${500 - profile.loyaltyPoints} نقطة للوصول للمستوى الذهبي`}
                  {profile.loyaltyPoints >= 500 &&
                    profile.loyaltyPoints < 1000 &&
                    `${1000 - profile.loyaltyPoints} نقطة للوصول للمستوى الماسي`}
                  {profile.loyaltyPoints >= 1000 && "تهانينا! وصلت لأعلى مستوى"}
                </p>
              </CardContent>
            </Card>

            {/* How to Earn Points */}
            <Card className="rounded-2xl shadow-lg border-0">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Gift className="w-5 h-5 text-blue-600" />
                  كيفية كسب النقاط
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-3 bg-blue-50 rounded-xl">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center">
                        <span className="text-white text-sm font-bold">1</span>
                      </div>
                      <span>نقطة واحدة لكل دينار أردني</span>
                    </div>
                    <Badge className="bg-blue-600 text-white">تلقائي</Badge>
                  </div>

                  <div className="flex items-center justify-between p-3 bg-green-50 rounded-xl">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-green-600 rounded-full flex items-center justify-center">
                        <span className="text-white text-sm font-bold">50</span>
                      </div>
                      <span>نقطة لكل مراجعة</span>
                    </div>
                    <Badge className="bg-green-600 text-white">مكافأة</Badge>
                  </div>

                  <div className="flex items-center justify-between p-3 bg-purple-50 rounded-xl">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-purple-600 rounded-full flex items-center justify-center">
                        <span className="text-white text-sm font-bold">100</span>
                      </div>
                      <span>نقطة لدعوة صديق</span>
                    </div>
                    <Badge className="bg-purple-600 text-white">إحالة</Badge>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Redeem Points */}
            <Card className="rounded-2xl shadow-lg border-0">
              <CardHeader>
                <CardTitle>استبدال النقاط</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-center justify-between p-3 border rounded-xl">
                    <div>
                      <div className="font-medium">خصم 5 دنانير</div>
                      <div className="text-sm text-gray-600">100 نقطة</div>
                    </div>
                    <Button size="sm" disabled={profile.loyaltyPoints < 100} className="rounded-xl">
                      استبدال
                    </Button>
                  </div>

                  <div className="flex items-center justify-between p-3 border rounded-xl">
                    <div>
                      <div className="font-medium">خصم 15 دينار</div>
                      <div className="text-sm text-gray-600">250 نقطة</div>
                    </div>
                    <Button size="sm" disabled={profile.loyaltyPoints < 250} className="rounded-xl">
                      استبدال
                    </Button>
                  </div>

                  <div className="flex items-center justify-between p-3 border rounded-xl">
                    <div>
                      <div className="font-medium">توصيل مجاني لشهر</div>
                      <div className="text-sm text-gray-600">500 نقطة</div>
                    </div>
                    <Button size="sm" disabled={profile.loyaltyPoints < 500} className="rounded-xl">
                      استبدال
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
