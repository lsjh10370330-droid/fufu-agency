'use client' 

import { useState } from 'react'
import Link from 'next/link'

export default function ProductForm({ product }: { product: any }) {
  // 預設選中的尺寸保持 M
  const [selectedSize, setSelectedSize] = useState('M')
  
  // 🛠️ 這裡改成你指定的專屬尺寸
  const sizes = ['M', 'XL', 'XXL']

  return (
    <div className="bg-gray-50 p-8 rounded-2xl mt-auto border border-gray-100">
      
      {/* 尺寸選擇區塊 */}
      <div className="mb-8">
        <label className="block text-gray-700 text-base font-bold mb-3">
          選擇衣服尺寸：<span className="text-blue-600 font-black text-lg">{selectedSize}</span>
        </label>
        <div className="flex gap-3">
          {sizes.map((size) => (
            <button
              key={size}
              type="button"
              onClick={() => setSelectedSize(size)}
              className={`w-14 h-14 rounded-xl font-bold transition-all duration-200 border text-base flex items-center justify-center ${
                selectedSize === size
                  ? 'bg-blue-600 text-white border-blue-600 shadow-lg shadow-blue-100 scale-105'
                  : 'bg-white text-gray-700 border-gray-200 hover:border-gray-400'
              }`}
            >
              {size}
            </button>
          ))}
        </div>
      </div>

      {/* 價格顯示 */}
      <div className="mb-8 border-t border-gray-200/60 pt-4">
        <p className="text-sm text-gray-500 mb-1 font-medium">預購優惠價</p>
        <p className="text-red-500 font-black text-4xl">NT$ {product.price}</p>
      </div>
      
      {/* 雙按鈕並排區塊 */}
      <div className="flex flex-col sm:flex-row gap-4">
        {/* 加入購物車 */}
        <button 
          onClick={() => alert(`已將 ${product.title} [尺寸: ${selectedSize}] 加入購物車！`)}
          className="flex-1 bg-blue-600 text-white font-bold py-4 rounded-xl hover:bg-blue-700 hover:shadow-lg hover:-translate-y-1 transition-all duration-200 text-lg flex items-center justify-center gap-2"
        >
          <span>🛒</span> 加入購物車
        </button>
        
        {/* 查看購物車 */}
        <Link href="/cart" className="flex-1 bg-white text-gray-800 font-bold py-4 rounded-xl hover:bg-gray-50 border border-gray-200 hover:shadow-md hover:-translate-y-1 transition-all duration-200 text-lg flex items-center justify-center gap-2 text-center">
          <span>🛍️</span> 查看購物車
        </Link>
      </div>

    </div>
  )
}