import Product from "./product"

const products=[
    {
        title:"音声から個人を識別しタスクを抽出するシステム",
        description:"四年生の研究活動で制作したシステムです。Pythonで書いており、GPTのAPIやデータ処理系のライブラリを用いています。会話音声が本人かそれ以外かを区別してタスク抽出をします。",
        imageSrc:"./noImage.png",
    },
    {
        title:"学食スマートオーダーシステム",
        description:"学校の実験で制作しました。学食を注文できるwebアプリです。管理者用メニューもあります。バックエンドを担当しましたが、バイブコーディングでいい作りとは言えないと思います。",
        imageSrc:"./mugitya.jpg",
    },
    {
        title:"ストリーマーシューター！(クライアント)",
        description:"ハッカソンで制作したもので、フロントエンドを担当しました。主にNext.jsやTypeScriptで書いていて、firebaseで認証や、WebSocketを使用してゲーム側との通信を行っています。",
        imageSrc:"./stShoot.png",
        githubLink:"https://github.com/shii-park/Stshoot_Frontend",
    }
]
export default function Products(){
    return (
        <div className="flex flex-col items-center justify-center mt-10 px-4">
            <p className="font-bold text-xl sm:text-2xl my-10">Products</p>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl w-full">
                {products.map((product)=>(
                    <Product key={product.title}{...product} />
                ))}
            </div>
        </div>
    )
}