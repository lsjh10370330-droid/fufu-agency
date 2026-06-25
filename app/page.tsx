import { supabase } from '../lib/supabase'
import Link from 'next/link'

export const revalidate = 0;

export default async function Home() {
  const { data: products } = await supabase
    .from('products')
    .select('*')
    .eq('status', 'active')
    .order('created_at', { ascending: false });

  return (
    <div>
      {/* 歡迎大看板 */}
      <div className="bg-blue-600 rounded-2xl shadow-lg p-10 mb-10 text-center text-white">
        <h2 className="text-3xl sm:text-4xl font-bold mb-4">歡迎來到 富富代購</h2>
        <p className="text-lg text-blue-100">輕鬆挑選各國精選預購商品，提供您最安心的賣貨便取貨服務！</p>
      </div>

      {/* 最新商品標題 */}
      <div className="flex justify-between items-end mb-6">
        <h3 className="text-2xl font-bold text-gray-800">最新收單中商品</h3>
      </div>
      
      {/* 商品卡片區塊 */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {products && products.length > 0 ? (
          products.map((product) => {
            
            let imageUrl = null;
            if (product.images) {
              if (Array.isArray(product.images) && product.images.length > 0) {
                imageUrl = product.images[0];
              } else if (typeof product.images === 'string') {
                const cleanStr = product.images.trim();
                if (cleanStr.startsWith('[') && cleanStr.endsWith(']')) {
                  try {
                    const parsed = JSON.parse(cleanStr);
                    if (parsed && parsed.length > 0) imageUrl = parsed[0];
                  } catch (e) {
                    imageUrl = cleanStr.replace(/[\[\]"]/g, '');
                  }
                } else {
                  imageUrl = cleanStr;
                }
              }
            }

            return (
              <Link href={`/product/${product.id}`} key={product.id} className="bg-white rounded-xl shadow-sm overflow-hidden border border-gray-100 hover:shadow-lg transition duration-300 block group transform hover:-translate-y-1">
                
                {/* 🛠️ 修正點：
                  1. 將 bg-gray-50 換成 bg-white 讓底色更乾淨
                  2. 加上 p-4 給圖片一點留白空間
                  3. 將 object-cover 換成 object-contain 讓圖片完整顯示
                */}
                <div className="h-48 bg-white flex items-center justify-center overflow-hidden border-b border-gray-100 p-4">
                  {imageUrl ? (
                    <img 
                      src={imageUrl} 
                      alt={product.title} 
                      className="w-full h-full object-contain group-hover:scale-105 transition duration-300"
                    />
                  ) : (
                    <div className="text-gray-400 font-medium text-sm">📷 暫無圖片</div>
                  )}
                </div>
                
                {/* 商品資訊 */}
                <div className="p-5">
                  <div className="text-xs text-blue-600 font-bold mb-2 bg-blue-50 inline-block px-2 py-1 rounded">預購中</div>
                  <h4 className="text-lg font-bold text-gray-800 mb-2 truncate">{product.title}</h4>
                  <p className="text-red-500 font-black text-xl mb-4">NT$ {product.price}</p>
                  <button className="w-full bg-gray-900 text-white font-bold py-2.5 rounded-lg group-hover:bg-blue-600 transition duration-300">
                    查看詳情
                  </button>
                </div>
              </Link>
            )
          })
        ) : (
          <p className="text-gray-500 col-span-full text-center py-10">目前還沒有商品上架喔！</p>
        )}
      </div>
    </div>
  )
}