"use client"

import { useState } from "react"
import { HomeSection, ProductsPage, CheckoutPage, AccountPage } from "@/components/home-section"
import { OrdersPage } from "@/components/orders-page"
import { ProfilePage } from "@/components/profile-page"
import { Package, Home, ShoppingCart, User, List } from "lucide-react"

export default function App() {
  const [currentPage, setCurrentPage] = useState("home")

  const renderPage = () => {
    switch (currentPage) {
      case "products":
        return <ProductsPage onBack={() => setCurrentPage("home")} onCheckout={() => setCurrentPage("checkout")} />
      case "checkout":
        return <CheckoutPage onBack={() => setCurrentPage("products")} />
      case "orders":
        return <OrdersPage onBack={() => setCurrentPage("home")} />
      case "profile":
        return <ProfilePage onBack={() => setCurrentPage("account")} />
      case "account":
        return <AccountPage onNavigateToProfile={() => setCurrentPage("profile")} />
      default:
        return <HomeSection onShop={() => setCurrentPage("products")} />
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {renderPage()}

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 px-2 py-2">
        <div className="flex justify-around">
          <button
            onClick={() => setCurrentPage("home")}
            className={`flex flex-col items-center py-2 px-3 rounded-lg transition-colors ${
              currentPage === "home" ? "text-blue-600 bg-blue-50" : "text-gray-600"
            }`}
          >
            <Home className="w-5 h-5 mb-1" />
            <span className="text-xs">الرئيسية</span>
          </button>
          <button
            onClick={() => setCurrentPage("products")}
            className={`flex flex-col items-center py-2 px-3 rounded-lg transition-colors ${
              currentPage === "products" ? "text-blue-600 bg-blue-50" : "text-gray-600"
            }`}
          >
            <List className="w-5 h-5 mb-1" />
            <span className="text-xs">المنتجات</span>
          </button>
          <button
            onClick={() => setCurrentPage("checkout")}
            className={`flex flex-col items-center py-2 px-3 rounded-lg transition-colors ${
              currentPage === "checkout" ? "text-blue-600 bg-blue-50" : "text-gray-600"
            }`}
          >
            <ShoppingCart className="w-5 h-5 mb-1" />
            <span className="text-xs">السلة</span>
          </button>
          <button
            onClick={() => setCurrentPage("orders")}
            className={`flex flex-col items-center py-2 px-3 rounded-lg transition-colors ${
              currentPage === "orders" ? "text-blue-600 bg-blue-50" : "text-gray-600"
            }`}
          >
            <Package className="w-5 h-5 mb-1" />
            <span className="text-xs">طلباتي</span>
          </button>
          <button
            onClick={() => setCurrentPage("account")}
            className={`flex flex-col items-center py-2 px-3 rounded-lg transition-colors ${
              ["account", "profile"].includes(currentPage) ? "text-blue-600 bg-blue-50" : "text-gray-600"
            }`}
          >
            <User className="w-5 h-5 mb-1" />
            <span className="text-xs">الحساب</span>
          </button>
        </div>
      </nav>
    </div>
  )
}
