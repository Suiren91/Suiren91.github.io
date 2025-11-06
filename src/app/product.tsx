import Image from "next/image";

interface productProps{
    title: string;
    description: string;
    imageSrc: string;
    githubLink?: string;
}

export default function Product({title,description,imageSrc,githubLink}: productProps){
    return (
    <div className="rounded-2xl shadow-md p-4 bg-white w-full">
      <div className="aspect-square relative rounded-lg overflow-hidden mb-3">
        <Image
          src={imageSrc}
          alt={title}
          fill
          className="object-cover"
        />
      </div>
      <h3 className="text-base sm:text-lg font-semibold mb-1">{title}</h3>
      <p className="text-xs sm:text-sm text-gray-600 mb-2">{description}</p>
      {githubLink && (
        <div className="flex items-center justify-center">
            <a href={githubLink} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline text-sm inline-block">
              GitHub
            </a>
        </div>
      )}
    </div>
    )
}