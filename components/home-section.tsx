"use client";

import {
  useState,
  useMemo,
  JSXElementConstructor,
  Key,
  PromiseLikeOfReactNode,
  ReactElement,
  ReactNode,
} from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  ShoppingCart,
  LogIn,
  LogOut,
  User,
  CreditCard,
  Mail,
} from "lucide-react";
import { AuthModal } from "@/components/auth-modal";
import { CheckoutFlow } from "@/components/checkout-flow";
import { OrderConfirmation } from "@/components/order-confirmation";
import { useAuth } from "@/lib/auth";
import { useOrders } from "@/lib/orders";
import {
  Droplet,
  Truck,
  Home,
  Building,
  Users,
  Clock,
  MapPin,
  ChevronLeft,
  Star,
  Shield,
  Award,
  Phone,
  Sparkles,
  Heart,
  Zap,
} from "lucide-react";

// Mock data
const PRODUCTS = [
  { id: 1, name: "مياه أكوا 500مل", price: "0.5", image: "/1.png" },
  { id: 2, name: "مياه أكوا 1.5لتر", price: "1.2", image: "/1.png" },
  { id: 3, name: "مياه أكوا 5لتر", price: "3.5", image: "/2.png" },
  { id: 4, name: "مياه أكوا 19لتر", price: "8.0", image: "/2.png" },
];

function useCart() {
  const [items, setItems] = useState(() => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem("aqua_cart");
      return saved ? JSON.parse(saved) : [];
    }
    return [];
  });

  const saveCart = (newItems: any[]) => {
    setItems(newItems);
    if (typeof window !== "undefined") {
      localStorage.setItem("aqua_cart", JSON.stringify(newItems));
    }
  };

  const add = (product: { id: any }) => {
    const newItems = [...items];
    const existing = newItems.find((item) => item.id === product.id);
    if (existing) {
      existing.qty += 1;
    } else {
      newItems.push({ ...product, qty: 1 });
    }
    saveCart(newItems);
  };

  const remove = (id) => {
    const newItems = items.filter((item) => item.id !== id);
    saveCart(newItems);
  };

  const changeQty = (id: any, qty: number) => {
    if (qty <= 0) return remove(id);
    const newItems = items.map((item) =>
      item.id === id ? { ...item, qty } : item
    );
    saveCart(newItems);
  };

  const total = items
    .reduce(
      (sum: number, item: { price: string; qty: number }) =>
        sum + Number.parseFloat(item.price) * item.qty,
      0
    )
    .toFixed(1);
  const itemCount = items.reduce(
    (sum: any, item: { qty: any }) => sum + item.qty,
    0
  );

  return { items, add, remove, changeQty, total, itemCount };
}

export function HomeSection({ onShop }: any) {
  const { itemCount } = useCart();
  const [isLoading, setIsLoading] = useState(false);

  const handleShopClick = async () => {
    setIsLoading(true);
    await new Promise((resolve) => setTimeout(resolve, 300)); // Smooth transition
    onShop();
    setIsLoading(false);
  };

  return (
    <div className="pb-20">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-blue-600 via-blue-700 to-blue-800 text-white overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-black/10"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-blue-900/20 to-transparent"></div>
          {[...Array(20)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-2 h-2 bg-white/20 rounded-full"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
              }}
              animate={{
                y: [-20, -100],
                opacity: [0, 1, 0],
              }}
              transition={{
                duration: 3 + Math.random() * 2,
                repeat: Number.POSITIVE_INFINITY,
                delay: Math.random() * 2,
              }}
            />
          ))}
        </div>
        <div className="relative px-6 py-20 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-md mx-auto"
          >
            <motion.div
              className="flex justify-center mb-6"
              whileHover={{ scale: 1.05 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <div className="p-4 bg-white/20 rounded-full backdrop-blur-sm border border-white/30 shadow-2xl">
                <Droplet className="w-12 h-12 text-white" />
              </div>
            </motion.div>
            <h1 className="text-3xl font-bold mb-3 text-balance bg-gradient-to-r from-white to-blue-100 bg-clip-text">
              مياه أكوا الطبيعية
            </h1>
            <p className="text-lg mb-2 text-blue-100">نقاء وجودة لا مثيل لها</p>
            <div className="flex items-center justify-center gap-2 mb-8">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 }}
              >
                <Badge
                  variant="secondary"
                  className="bg-blue-900/80 text-white border-blue-700/50 backdrop-blur-sm"
                >
                  <Sparkles className="w-3 h-3 ml-1" />
                  توصيل مجاني
                </Badge>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4 }}
              >
                <Badge
                  variant="secondary"
                  className="bg-blue-900/80 text-white border-blue-700/50 backdrop-blur-sm"
                >
                  <Zap className="w-3 h-3 ml-1" />
                  خدمة 24/7
                </Badge>
              </motion.div>
            </div>
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Button
                size="lg"
                className="bg-white text-blue-700 font-bold px-8 py-3 rounded-full hover:bg-blue-50 transition-all duration-300 shadow-lg hover:shadow-xl border-2 border-white/20"
                onClick={handleShopClick}
                disabled={isLoading}
              >
                {isLoading ? (
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{
                      duration: 1,
                      repeat: Number.POSITIVE_INFINITY,
                      ease: "linear",
                    }}
                    className="w-5 h-5 border-2 border-blue-700 border-t-transparent rounded-full"
                  />
                ) : (
                  "تسوق الآن"
                )}
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="px-6 -mt-12 relative z-10 mb-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <Card className="rounded-2xl shadow-2xl border-0 bg-white/95 backdrop-blur-sm overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-blue-50/50 to-purple-50/50"></div>
            <CardContent className="p-8 relative">
              <div className="grid grid-cols-3 text-center gap-6">
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.3 }}
                  whileHover={{ scale: 1.05 }}
                  className="group cursor-pointer"
                >
                  <motion.h3
                    className="text-3xl font-bold text-blue-600 mb-1 group-hover:text-blue-700 transition-colors"
                    animate={{ scale: [1, 1.1, 1] }}
                    transition={{
                      duration: 2,
                      repeat: Number.POSITIVE_INFINITY,
                    }}
                  >
                    {itemCount}
                  </motion.h3>
                  <p className="text-sm text-gray-600 font-medium">في السلة</p>
                </motion.div>
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.4 }}
                  whileHover={{ scale: 1.05 }}
                  className="group cursor-pointer"
                >
                  <h3 className="text-3xl font-bold text-green-600 mb-1 group-hover:text-green-700 transition-colors">
                    24/7
                  </h3>
                  <p className="text-sm text-gray-600 font-medium">
                    خدمة التوصيل
                  </p>
                </motion.div>
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.5 }}
                  whileHover={{ scale: 1.05 }}
                  className="group cursor-pointer"
                >
                  <h3 className="text-3xl font-bold text-purple-600 mb-1 group-hover:text-purple-700 transition-colors">
                    +50
                  </h3>
                  <p className="text-sm text-gray-600 font-medium">
                    أنواع المياه
                  </p>
                </motion.div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </section>

      {/* Services Section */}
      <section className="px-6 py-12">
        <motion.div
          className="text-center mb-10"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <h2 className="text-3xl font-bold text-gray-900 mb-3 text-balance">
            خدماتنا المميزة
          </h2>
          <p className="text-gray-600 max-w-md mx-auto text-pretty">
            نقدم أفضل الخدمات لضمان راحتكم ورضاكم التام
          </p>
        </motion.div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            whileHover={{ y: -5 }}
          >
            <Card className="rounded-2xl shadow-lg border-0 hover:shadow-2xl transition-all duration-500 group overflow-hidden relative">
              <div className="absolute inset-0 bg-gradient-to-br from-red-50 to-orange-50 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <CardContent className="p-8 text-center relative">
                <motion.div
                  className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-red-200 transition-all duration-300"
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.6 }}
                >
                  <Truck className="w-8 h-8 text-red-600" />
                </motion.div>
                <h3 className="font-bold text-lg mb-2 text-gray-900 group-hover:text-red-700 transition-colors">
                  توصيل سريع
                </h3>
                <p className="text-sm text-gray-600 leading-relaxed">
                  توصيل خلال ساعتين داخل المدن الرئيسية
                </p>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            whileHover={{ y: -5 }}
          >
            <Card className="rounded-2xl shadow-lg border-0 hover:shadow-2xl transition-all duration-500 group overflow-hidden relative">
              <div className="absolute inset-0 bg-gradient-to-br from-blue-50 to-cyan-50 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <CardContent className="p-8 text-center relative">
                <motion.div
                  className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-blue-200 transition-all duration-300"
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.6 }}
                >
                  <Shield className="w-8 h-8" />
                </motion.div>
                <h3 className="font-bold text-lg mb-2 text-gray-900 group-hover:text-blue-700 transition-colors">
                  جودة مضمونة
                </h3>
                <p className="text-sm text-gray-600 leading-relaxed">
                  مياه طبيعية 100% مع شهادات الجودة العالمية
                </p>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            whileHover={{ y: -5 }}
          >
            <Card className="rounded-2xl shadow-lg border-0 hover:shadow-2xl transition-all duration-500 group overflow-hidden relative">
              <div className="absolute inset-0 bg-gradient-to-br from-green-50 to-emerald-50 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <CardContent className="p-8 text-center relative">
                <motion.div
                  className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-green-200 transition-all duration-300"
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.6 }}
                >
                  <Award className="w-8 h-8" />
                </motion.div>
                <h3 className="font-bold text-lg mb-2 text-gray-900 group-hover:text-green-700 transition-colors">
                  أسعار تنافسية
                </h3>
                <p className="text-sm text-gray-600 leading-relaxed">
                  أفضل الأسعار في السوق مع ضمان الجودة
                </p>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </section>

      {/* Special Offers */}
      <section className="px-6 py-12">
        <motion.div
          className="text-center mb-10"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h2 className="text-3xl font-bold text-gray-900 mb-3 text-balance">
            عروض خاصة
          </h2>
          <p className="text-gray-600 text-pretty">
            استفد من عروضنا المحدودة الآن
          </p>
        </motion.div>
        <div className="space-y-6 max-w-md mx-auto">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
            whileHover={{ scale: 1.02, x: 5 }}
          >
            <Card className="bg-gradient-to-r from-orange-500 via-orange-600 to-red-500 text-white rounded-2xl border-0 shadow-xl hover:shadow-2xl transition-all duration-300 overflow-hidden relative">
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
                animate={{ x: [-100, 400] }}
                transition={{
                  duration: 3,
                  repeat: Number.POSITIVE_INFINITY,
                  ease: "linear",
                }}
              />
              <CardContent className="p-6 relative">
                <div className="flex items-center gap-3 mb-2">
                  <motion.div
                    className="text-2xl"
                    animate={{ rotate: [0, 10, -10, 0] }}
                    transition={{
                      duration: 2,
                      repeat: Number.POSITIVE_INFINITY,
                    }}
                  >
                    🎉
                  </motion.div>
                  <h3 className="font-bold text-lg">
                    خصم 20% على الطلبية الأولى
                  </h3>
                </div>
                <p className="text-orange-100 mb-3">للعملاء الجدد فقط</p>
                <div className="bg-white/20 rounded-lg p-3 backdrop-blur-sm border border-white/30">
                  <p className="text-sm">
                    استخدم كود:{" "}
                    <span className="font-mono font-bold text-lg bg-white/20 px-2 py-1 rounded">
                      WELCOME20
                    </span>
                  </p>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            whileHover={{ scale: 1.02, x: -5 }}
          >
            <Card className="bg-gradient-to-r from-green-500 via-green-600 to-emerald-500 text-white rounded-2xl border-0 shadow-xl hover:shadow-2xl transition-all duration-300 overflow-hidden relative">
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
                animate={{ x: [-100, 400] }}
                transition={{
                  duration: 3,
                  repeat: Number.POSITIVE_INFINITY,
                  ease: "linear",
                  delay: 1.5,
                }}
              />
              <CardContent className="p-6 relative">
                <div className="flex items-center gap-3 mb-2">
                  <motion.div
                    className="text-2xl"
                    animate={{ y: [0, -5, 0] }}
                    transition={{
                      duration: 2,
                      repeat: Number.POSITIVE_INFINITY,
                    }}
                  >
                    📦
                  </motion.div>
                  <h3 className="font-bold text-lg">توصيل مجاني</h3>
                </div>
                <p className="text-green-100 mb-3">
                  للطلبات فوق 50 دينار أردني
                </p>
                <div className="bg-white/20 rounded-lg p-3 backdrop-blur-sm border border-white/30">
                  <p className="text-sm">داخل عمان والزرقاء وإربد</p>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </section>

      {/* Product Categories */}
      <section className="px-6 py-12">
        <div className="text-center mb-10">
          <h2 className="text-3xl font-bold text-gray-900 mb-3">
            فئات المنتجات
          </h2>
          <p className="text-gray-600">اختر الفئة المناسبة لاحتياجاتك</p>
        </div>
        <div className="grid grid-cols-2 gap-6 max-w-md mx-auto">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.1 }}
          >
            <Card className="bg-gradient-to-br from-blue-500 to-blue-600 text-white rounded-2xl border-0 shadow-xl hover:shadow-2xl transition-all duration-300 cursor-pointer group">
              <CardContent className="p-8 text-center">
                <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-white/30 transition-colors">
                  <Home className="w-6 h-6" />
                </div>
                <h3 className="font-bold text-lg">للمنازل</h3>
                <p className="text-blue-100 text-sm mt-2">
                  حلول مياه للاستخدام المنزلي
                </p>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
          >
            <Card className="bg-gradient-to-br from-green-500 to-green-600 text-white rounded-2xl border-0 shadow-xl hover:shadow-2xl transition-all duration-300 cursor-pointer group">
              <CardContent className="p-8 text-center">
                <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-white/30 transition-colors">
                  <Building className="w-6 h-6" />
                </div>
                <h3 className="font-bold text-lg">للشركات</h3>
                <p className="text-green-100 text-sm mt-2">
                  حلول مياه للمكاتب والشركات
                </p>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="px-6 py-12">
        <div className="text-center mb-10">
          <h2 className="text-3xl font-bold text-gray-900 mb-3">
            المنتجات المميزة
          </h2>
          <p className="text-gray-600">أفضل منتجاتنا الأكثر طلباً</p>
        </div>
        <div className="grid grid-cols-2 gap-6 max-w-md mx-auto">
          {PRODUCTS.slice(0, 2).map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className="rounded-2xl shadow-lg border-0 overflow-hidden hover:shadow-xl transition-all duration-300 group">
                <div className="relative">
                  <img
                    src={product.image || "/placeholder.svg"}
                    alt={product.name}
                    className="w-full h-32 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute top-2 right-2">
                    <Badge className="bg-blue-600 text-white">مميز</Badge>
                  </div>
                </div>
                <CardContent className="p-4 text-center">
                  <h3 className="font-bold text-gray-900 mb-2">
                    {product.name}
                  </h3>
                  <div className="flex items-center justify-center gap-1 mb-3">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className="w-3 h-3 fill-yellow-400 text-yellow-400"
                      />
                    ))}
                    <span className="text-xs text-gray-500 mr-1">(4.9)</span>
                  </div>
                  <p className="text-blue-600 font-bold text-lg mb-3">
                    {product.price} JOD
                  </p>
                  <Button
                    className="w-full bg-blue-600 hover:bg-blue-700 text-white rounded-xl"
                    onClick={() =>
                      window.scrollTo({ top: 0, behavior: "smooth" })
                    }
                  >
                    تصفّح كل المنتجات
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Company Info */}
      <section className="bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 text-white py-16 px-6 relative overflow-hidden">
        <div className="absolute inset-0">
          {[...Array(30)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-1 h-1 bg-white/10 rounded-full"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
              }}
              animate={{
                opacity: [0, 1, 0],
                scale: [0, 1, 0],
              }}
              transition={{
                duration: 4 + Math.random() * 2,
                repeat: Number.POSITIVE_INFINITY,
                delay: Math.random() * 3,
              }}
            />
          ))}
        </div>
        <div className="max-w-4xl mx-auto relative">
          <motion.div
            className="text-center mb-12"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <h2 className="text-3xl font-bold mb-4 text-balance bg-gradient-to-r from-white to-blue-200 bg-clip-text">
              عن شركة أكوا الطبيعية
            </h2>
            <p className="text-blue-100 text-lg max-w-2xl mx-auto leading-relaxed text-pretty">
              تأسست شركة أكوا الطبيعية في عام 2015 وأصبحت من الشركات الرائدة في
              مجال توزيع المياه الطبيعية في الأردن، نلتزم بتقديم أعلى معايير
              الجودة والخدمة لعملائنا الكرام.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              whileHover={{ scale: 1.05 }}
              className="text-center group cursor-pointer"
            >
              <motion.div
                className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-blue-500 transition-colors shadow-lg"
                whileHover={{ rotate: 360 }}
                transition={{ duration: 0.6 }}
              >
                <Users className="w-8 h-8" />
              </motion.div>
              <motion.h3
                className="text-2xl font-bold mb-2"
                animate={{ scale: [1, 1.05, 1] }}
                transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
              >
                50K+
              </motion.h3>
              <p className="text-blue-200">عميل راضي</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              whileHover={{ scale: 1.05 }}
              className="text-center group cursor-pointer"
            >
              <motion.div
                className="w-16 h-16 bg-green-600 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-green-500 transition-colors shadow-lg"
                whileHover={{ rotate: 360 }}
                transition={{ duration: 0.6 }}
              >
                <Clock className="w-8 h-8" />
              </motion.div>
              <h3 className="text-2xl font-bold mb-2">9+</h3>
              <p className="text-blue-200">سنوات خبرة</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              whileHover={{ scale: 1.05 }}
              className="text-center group cursor-pointer"
            >
              <motion.div
                className="w-16 h-16 bg-purple-600 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-purple-500 transition-colors shadow-lg"
                whileHover={{ rotate: 360 }}
                transition={{ duration: 0.6 }}
              >
                <MapPin className="w-8 h-8" />
              </motion.div>
              <h3 className="text-2xl font-bold mb-2">15</h3>
              <p className="text-blue-200">مدينة نخدمها</p>
            </motion.div>
          </div>

          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-8 border-t border-blue-800"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
          >
            <div className="text-center md:text-right">
              <h4 className="font-bold text-lg mb-4 text-blue-200">
                تواصل معنا
              </h4>
              <div className="space-y-3">
                <motion.div
                  className="flex items-center justify-center md:justify-start gap-3 group cursor-pointer"
                  whileHover={{ x: 5 }}
                >
                  <Phone className="w-5 h-5 text-blue-400 group-hover:text-blue-300 transition-colors" />
                  <span className="text-blue-100 group-hover:text-white transition-colors">
                    +962 6 123 4567
                  </span>
                </motion.div>
                <motion.div
                  className="flex items-center justify-center md:justify-start gap-3 group cursor-pointer"
                  whileHover={{ x: 5 }}
                >
                  <Mail className="w-5 h-5 text-blue-400 group-hover:text-blue-300 transition-colors" />
                  <span className="text-blue-100 group-hover:text-white transition-colors">
                    info@aqua-natural.jo
                  </span>
                </motion.div>
              </div>
            </div>
            <div className="text-center md:text-left">
              <h4 className="font-bold text-lg mb-4 text-blue-200">
                ساعات العمل
              </h4>
              <div className="space-y-2 text-blue-100">
                <p>الأحد - الخميس: 8:00 ص - 8:00 م</p>
                <p>الجمعة - السبت: 9:00 ص - 6:00 م</p>
                <motion.p
                  className="text-green-400 font-medium"
                  animate={{ opacity: [1, 0.7, 1] }}
                  transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
                >
                  خدمة التوصيل: 24/7
                </motion.p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}

export function ProductsPage({ onBack, onCheckout }: any) {
  const { add } = useCart();
  const [loadingProducts, setLoadingProducts] = useState({});

  const handleAddToCart = async (product: {
    id: any;
    name?: string;
    price?: string;
    image?: string;
  }) => {
    setLoadingProducts((prev) => ({ ...prev, [product.id]: true }));
    await new Promise((resolve) => setTimeout(resolve, 500)); // Simulate API call
    add(product);
    setLoadingProducts((prev) => ({ ...prev, [product.id]: false }));
  };

  return (
    <div className="px-6 py-6 pb-24">
      <motion.div
        className="flex items-center gap-3 mb-8"
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
      >
        <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
          <Button
            variant="ghost"
            className="p-2 hover:bg-gray-100 rounded-full"
            onClick={onBack}
          >
            <ChevronLeft className="w-5 h-5" />
          </Button>
        </motion.div>
        <div>
          <h2 className="text-2xl font-bold text-gray-900 text-balance">
            كل المنتجات
          </h2>
          <p className="text-gray-600 text-sm text-pretty">
            اختر من مجموعة واسعة من المياه الطبيعية
          </p>
        </div>
      </motion.div>

      <div className="grid grid-cols-2 gap-6">
        {PRODUCTS.map((product, index) => (
          <motion.div
            key={product.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            whileHover={{ y: -5 }}
          >
            <Card className="rounded-2xl shadow-lg border-0 overflow-hidden hover:shadow-2xl transition-all duration-500 group relative">
              <div className="absolute inset-0 bg-gradient-to-br from-blue-50/50 to-purple-50/50 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <div className="relative">
                <motion.img
                  src={product.image || "/placeholder.svg"}
                  alt={product.name}
                  className="w-full h-32 object-cover"
                  whileHover={{ scale: 1.1 }}
                  transition={{ duration: 0.3 }}
                />
                <div className="absolute top-2 right-2">
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: index * 0.1 + 0.2 }}
                  >
                    <Badge className="bg-green-600 text-white shadow-lg">
                      متوفر
                    </Badge>
                  </motion.div>
                </div>
                <motion.div
                  className="absolute top-2 left-2 opacity-0 group-hover:opacity-100 transition-opacity"
                  whileHover={{ scale: 1.2 }}
                >
                  <Heart className="w-5 h-5 text-red-500 cursor-pointer" />
                </motion.div>
              </div>
              <CardContent className="p-4 text-center relative">
                <h3 className="font-bold text-gray-900 mb-2 text-sm group-hover:text-blue-700 transition-colors">
                  {product.name}
                </h3>
                <div className="flex items-center justify-center gap-1 mb-2">
                  {[...Array(5)].map((_, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, scale: 0 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: index * 0.1 + i * 0.05 }}
                    >
                      <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                    </motion.div>
                  ))}
                </div>
                <motion.p
                  className="text-blue-600 font-bold text-lg mb-3"
                  animate={{ scale: [1, 1.05, 1] }}
                  transition={{
                    duration: 2,
                    repeat: Number.POSITIVE_INFINITY,
                    delay: index * 0.2,
                  }}
                >
                  {product.price} JOD
                </motion.p>
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <Button
                    className="w-full bg-blue-600 hover:bg-blue-700 text-white rounded-xl transition-all duration-300"
                    onClick={() => handleAddToCart(product)}
                    disabled={loadingProducts[product.id] as any}
                  >
                    {loadingProducts[product.id] ? (
                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{
                          duration: 1,
                          repeat: Number.POSITIVE_INFINITY,
                          ease: "linear",
                        }}
                        className="w-4 h-4 border-2 border-white border-t-transparent rounded-full"
                      />
                    ) : (
                      "أضف للسلة"
                    )}
                  </Button>
                </motion.div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
      >
        <Button
          size="lg"
          className="mt-8 w-full bg-green-600 hover:bg-green-700 text-white rounded-xl py-4 shadow-lg hover:shadow-xl transition-all duration-300"
          onClick={onCheckout}
        >
          المتابعة إلى الدفع
        </Button>
      </motion.div>
    </div>
  );
}

export function CheckoutPage({ onBack }: any) {
  const { items, remove, changeQty, total } = useCart();
  const { addOrder } = useOrders();
  const [showCheckoutFlow, setShowCheckoutFlow] = useState(false);
  const [orderData, setOrderData] = useState(null);
  const productsById = useMemo(
    () => Object.fromEntries(PRODUCTS.map((p) => [p.id, p])),
    []
  );

  const handleOrderComplete = (data: any) => {
    addOrder(data);
    setOrderData(data);
    // Clear cart after successful order
    if (typeof window !== "undefined") {
      localStorage.removeItem("aqua_cart");
    }
  };

  const handleBackToHome = () => {
    setOrderData(null);
    setShowCheckoutFlow(false);
    onBack();
  };

  if (orderData) {
    return (
      <OrderConfirmation
        orderData={orderData}
        onBackToHome={handleBackToHome}
      />
    );
  }

  if (showCheckoutFlow) {
    return (
      <CheckoutFlow
        items={items}
        total={total}
        onBack={() => setShowCheckoutFlow(false)}
        onOrderComplete={handleOrderComplete}
      />
    );
  }

  return (
    <div className="px-6 py-6 pb-24">
      <div className="flex items-center gap-3 mb-8">
        <Button
          variant="ghost"
          className="p-2 hover:bg-gray-100 rounded-full"
          onClick={onBack}
        >
          <ChevronLeft className="w-5 h-5" />
        </Button>
        <div>
          <h2 className="text-2xl font-bold text-gray-900">سلة التسوق</h2>
          <p className="text-gray-600 text-sm">راجع طلبك قبل إتمام الشراء</p>
        </div>
      </div>

      {items.length === 0 ? (
        <Card className="p-8 text-center rounded-2xl shadow-lg border-0">
          <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <ShoppingCart className="w-8 h-8 text-gray-400" />
          </div>
          <h3 className="font-bold text-gray-900 mb-2">سلتك فارغة حالياً</h3>
          <p className="text-gray-600 mb-4">ابدأ بإضافة المنتجات لسلة التسوق</p>
          <Button onClick={onBack} className="bg-blue-600 hover:bg-blue-700">
            تصفح المنتجات
          </Button>
        </Card>
      ) : (
        <>
          <div className="space-y-4 mb-8">
            {items.map(
              (item: {
                id: Key | null | undefined;
                qty:
                  | string
                  | number
                  | boolean
                  | ReactElement<any, string | JSXElementConstructor<any>>
                  | Iterable<ReactNode>
                  | PromiseLikeOfReactNode
                  | null
                  | undefined;
              }) => {
                const product = productsById[item.id];
                return (
                  <Card
                    key={item.id}
                    className="rounded-2xl shadow-lg border-0 overflow-hidden"
                  >
                    <CardContent className="p-4">
                      <div className="flex items-center gap-4">
                        <img
                          src={product.image || "/placeholder.svg"}
                          alt={product.name}
                          className="w-16 h-16 rounded-xl object-cover"
                        />
                        <div className="flex-1">
                          <h4 className="font-bold text-gray-900 mb-1">
                            {product.name}
                          </h4>
                          <p className="text-blue-600 font-bold">
                            {product.price} JOD
                          </p>
                        </div>
                        <div className="flex items-center gap-2">
                          <Button
                            size="sm"
                            variant="outline"
                            className="w-8 h-8 p-0 rounded-full bg-transparent"
                            onClick={() => changeQty(item.id, item.qty - 1)}
                          >
                            -
                          </Button>
                          <span className="w-8 text-center font-medium">
                            {item.qty}
                          </span>
                          <Button
                            size="sm"
                            variant="outline"
                            className="w-8 h-8 p-0 rounded-full bg-transparent"
                            onClick={() => changeQty(item.id, item.qty + 1)}
                          >
                            +
                          </Button>
                        </div>
                        <Button
                          variant="destructive"
                          size="sm"
                          className="rounded-full"
                          onClick={() => remove(item.id)}
                        >
                          حذف
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                );
              }
            )}
          </div>

          <Card className="rounded-2xl shadow-lg border-0">
            <CardContent className="p-6">
              <div className="flex justify-between items-center text-lg font-bold mb-6 pb-4 border-b">
                <span>المجموع الكلي</span>
                <span className="text-blue-600">{total} JOD</span>
              </div>

              <Button
                size="lg"
                className="w-full bg-blue-600 hover:bg-blue-700 text-white rounded-xl py-4"
                onClick={() => setShowCheckoutFlow(true)}
              >
                <CreditCard className="w-5 h-5 ml-2" />
                إتمام الطلب ({total} JOD)
              </Button>
            </CardContent>
          </Card>
        </>
      )}
    </div>
  );
}

export function AccountPage({ onNavigateToProfile }) {
  const { user, signInGoogle, signInApple, signOut, loading } = useAuth();
  const [showAuthModal, setShowAuthModal] = useState(false);

  return (
    <div className="px-6 py-6 pb-24">
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">حسابي</h2>
        <p className="text-gray-600">إدارة حسابك وطلباتك</p>
      </div>

      {!user ? (
        <Card className="rounded-2xl shadow-lg border-0">
          <CardContent className="p-8 text-center">
            <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <LogIn className="w-8 h-8 text-blue-600" />
            </div>
            <h3 className="font-bold text-gray-900 mb-2">مرحباً بك</h3>
            <p className="text-gray-600 mb-6 leading-relaxed">
              سجّل دخولك للاستفادة من تتبع الطلبات والعناوين المحفوظة والعروض
              الخاصة
            </p>

            <div className="space-y-4">
              <Button
                size="lg"
                className="w-full bg-red-600 hover:bg-red-700 text-white rounded-xl px-8"
                onClick={signInGoogle}
                disabled={loading}
              >
                <svg className="w-5 h-5 ml-2" viewBox="0 0 24 24">
                  <path
                    fill="currentColor"
                    d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                  />
                  <path
                    fill="currentColor"
                    d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.22.81-.62z"
                  />
                  <path
                    fill="currentColor"
                    d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                  />
                  <path
                    fill="currentColor"
                    d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.81.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"
                  />
                </svg>
                تسجيل الدخول عبر Google
              </Button>

              <Button
                size="lg"
                className="w-full bg-black hover:bg-gray-800 text-white rounded-xl px-8"
                onClick={signInApple}
                disabled={loading}
              >
                <svg
                  className="w-5 h-5 ml-2"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.81.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
                </svg>
                تسجيل الدخول عبر Apple
              </Button>

              <div className="relative">
                <div className="absolute inset-0 flex items-center">
                  <span className="w-full border-t" />
                </div>
                <div className="relative flex justify-center text-xs uppercase">
                  <span className="bg-white px-2 text-muted-foreground">
                    أو
                  </span>
                </div>
              </div>

              <Button
                variant="outline"
                size="lg"
                className="w-full rounded-xl border-gray-200 hover:bg-gray-50 bg-transparent"
                onClick={() => setShowAuthModal(true)}
              >
                <Mail className="w-5 h-5 ml-2" />
                تسجيل الدخول بالبريد الإلكتروني
              </Button>
            </div>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-6">
          <Card className="rounded-2xl shadow-lg border-0">
            <CardContent className="p-8 text-center">
              {user.photo && (
                <img
                  src={user.photo || "/placeholder.svg"}
                  alt={user.name}
                  className="w-20 h-20 rounded-full mx-auto mb-4 border-4 border-blue-100"
                />
              )}
              <h3 className="font-bold text-xl text-gray-900 mb-1">
                {user.name || user.email}
              </h3>
              <p className="text-gray-600 mb-2">{user.email}</p>
              <Badge variant="secondary" className="mb-4">
                {user.provider === "google"
                  ? "Google"
                  : user.provider === "apple"
                  ? "Apple"
                  : "البريد الإلكتروني"}
              </Badge>
              <div>
                <Button
                  variant="outline"
                  className="rounded-xl border-gray-200 hover:bg-gray-50 bg-transparent"
                  onClick={signOut}
                  disabled={loading}
                >
                  <LogOut className="w-4 h-4 ml-2" />
                  تسجيل الخروج
                </Button>
              </div>
            </CardContent>
          </Card>

          <div className="grid grid-cols-2 gap-4">
            <Card
              className="rounded-2xl shadow-lg border-0 hover:shadow-xl transition-shadow cursor-pointer"
              onClick={() => (window.location.hash = "orders")}
            >
              <CardContent className="p-6 text-center">
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-3">
                  <ShoppingCart className="w-6 h-6 text-blue-600" />
                </div>
                <h4 className="font-bold text-gray-900 mb-1">طلباتي</h4>
                <p className="text-xs text-gray-600">تتبع الطلبات</p>
              </CardContent>
            </Card>

            <Card
              className="rounded-2xl shadow-lg border-0 hover:shadow-xl transition-shadow cursor-pointer"
              onClick={onNavigateToProfile}
            >
              <CardContent className="p-6 text-center">
                <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-3">
                  <User className="w-6 h-6 text-green-600" />
                </div>
                <h4 className="font-bold text-gray-900 mb-1">الملف الشخصي</h4>
                <p className="text-xs text-gray-600">إدارة المعلومات</p>
              </CardContent>
            </Card>
          </div>
        </div>
      )}

      {/* Auth Modal */}
      <AuthModal open={showAuthModal} onOpenChange={setShowAuthModal} />
    </div>
  );
}
