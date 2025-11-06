interface productProps{
    name: string;
    description: string;
    star: number;
}

export default function Skill({name,description,star}: productProps){
    // 5段階で黒星と透明な星を生成
    const filledStars = Array(star).fill('★');
    const emptyStars = Array(5 - star).fill('☆');
    const stars = [...filledStars, ...emptyStars];

    return (
    <div className="flex flex-col items-center rounded-2xl shadow-md p-4 bg-white w-full">
      <h3 className="text-base sm:text-lg font-semibold mb-1">{name}</h3>
      <div className="flex mb-2">
        {stars.map((star, index) => (
          <span key={index} className={star === '★' ? 'text-yellow-500' : 'text-gray-300'}>
            {star}
          </span>
        ))}
      </div>
      <p className="text-xs sm:text-sm text-gray-600 mb-2">{description}</p>
    </div>
    )
}