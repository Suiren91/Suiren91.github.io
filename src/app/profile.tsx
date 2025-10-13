export default function Profile(){
    return (
        <div className="flex justify-center items-center mt-10">
            <div>
                <img src="./icon.jpg" width={175} height={175} className="rounded" />
            </div>
            <div className="ml-10 text-gray-600">
                <p className="font-bold text-2xl mb-2">Rento Kunihiro</p>
                <p className="mb-1">Handle: Suiren91</p>
                <p className="mb-1">Age: 20</p>
                <p className="mb-1">Education: National Institute of Technology, Kitakyushu College</p>
                <p className="mb-1">Address: Fukuoka, Japan</p>
                <p className="mb-1">Occupation: Student</p>
            </div>
        </div>
    )
}