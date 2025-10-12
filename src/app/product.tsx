import Image from "next/image";

interface productProps{
    title: string;
    description: string;
    imageSrc: string;
}

export default function Product({title,description,imageSrc}: productProps){
    return (
    <div className="rounded-2xl shadow-md p-4 bg-white">
      <div className="w-full h-48 relative rounded-lg overflow-hidden mb-3">
        <Image
          src={imageSrc}
          alt={title}
          fill
          className="object-cover"
        />
      </div>
      <h3 className="text-lg font-semibold mb-1">{title}</h3>
      <p className="text-sm text-gray-600">{description}</p>
    </div>
    )
}