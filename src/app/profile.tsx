export default function Profile(){
    return (
        <div className="flex flex-col md:flex-row justify-center items-center mt-10 px-4">
            <div className="mb-6 md:mb-0">
                <img src="./icon.jpg" width={175} height={175} className="rounded" />
            </div>
            <div className="md:ml-10 text-gray-600 text-center md:text-left">
                <p className="font-bold text-xl sm:text-2xl mb-2">Rento Kunihiro</p>
                <p className="mb-1 text-sm sm:text-base">Handle: Suiren91</p>
                <p className="mb-1 text-sm sm:text-base">Age: 20</p>
                <p className="mb-1 text-sm sm:text-base">Education: National Institute of Technology, Kitakyushu College</p>
                <p className="mb-1 text-sm sm:text-base">Address: Fukuoka, Japan</p>
                <p className="mb-1 text-sm sm:text-base">Occupation: Student</p>
            </div>
        </div>
    )
}