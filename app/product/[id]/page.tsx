import { supabase } from '../../../lib/supabase'
import ProductForm from './ProductForm' // 🛠️ 引入剛剛建好的尺寸互動檔案

export default async function ProductPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;

  const { data: product } = await supabase
    .from('products')
    .select('*')
    .eq('id', id)
    .single();

  if (!product) {
    return <div className="text-center py-20 text-xl font-bold text-gray-500">找不到此商品喔！</div>
  }

  // 終極防呆圖片解析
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
    <div className="max-w-6xl mx-auto py-10 px-4">
      {/* 麵包屑導覽 */}
      <div className="mb-8 text-sm text-gray-500">
        <a href="/" className="hover:text-blue-600 font-medium transition">首頁</a>
        <span className="mx-3">&gt;</span>
        <span className="text-gray-800 font-bold">{product.title}</span>
      </div>

      {/* 主要商品區塊 */}
      <div className="bg-white rounded-3xl shadow-xl border border-gray-100 overflow-hidden flex flex-col md:flex-row min-h-[500px]">
        
        {/* 左側：商品圖片區 */}
        <div className="md:w-1/2 bg-gray-50 flex items-center justify-center p-8 border-b md:border-b-0 md:border-r border-gray-100">
          {imageUrl ? (
            <img 
              src={imageUrl} 
              alt={product.title} 
              className="w-full h-full max-h-[450px] object-contain rounded-2xl shadow-sm"
            />
          ) : (
            <div className="text-gray-400 font-bold text-lg bg-gray-200 w-full h-full min-h-[350px] flex items-center justify-center rounded-2xl border-2 border-dashed border-gray-300">
              📷 尚未上傳商品圖片
            </div>
          )}
        </div>
        
        {/* 右側：商品資訊與結帳區 */}
        <div className="md:w-1/2 p-10 flex flex-col justify-between bg-white">
          <div>
            <span className="bg-red-100 text-red-600 text-sm font-bold px-4 py-1.5 rounded-full mb-6 inline-block">
              🔥 熱門預購中
            </span>
            <h1 className="text-4xl font-black text-gray-800 mb-6 leading-tight">
              {product.title}
            </h1>
            <p className="text-gray-600 text-lg mb-8 leading-relaxed">
              {product.description || '目前還沒有詳細說明喔！'}
            </p>
          </div>
          
          {/* 🛠️ 這裡直接換成有尺寸選擇與雙按鈕的 ProductForm */}
          <ProductForm product={product} />
        </div>

      </div>
    </div>
  )
}