export default function Header(){
    return (
        <div className="w-full h-15 flex items-center justify-end px-4 sm:px-6 md:px-10">
            {/*<h1>Suiren91&apos;s portfolio</h1>*/}
                <ul className="flex space-x-3 sm:space-x-4 md:space-x-6 p-0 m-0 text-sm sm:text-base">
                    <li className="cursor-pointer hover:text-gray-600">Home</li>
                    <li className="cursor-pointer hover:text-gray-600">Profile</li>
                    <li className="cursor-pointer hover:text-gray-600">Products</li>
                    <li className="cursor-pointer hover:text-gray-600">Skills</li>
                </ul>
        </div>
    )
}