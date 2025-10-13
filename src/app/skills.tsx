import Skill from "./skill"

const skills=[
    {
        name:"C",
        description:"授業内で使用しました。他の言語に比べるとまだ使えると思います。",
        star:2
        
    },
    {
        name:"TypeScript",
        description:"最近始めました。うまくTypeScriptの恩恵を活かせていません。",
        star:1
    },
    {
        name:"Kotlin",
        description:"最近始めたのでまだあまり理解できていませんが、最近では一番興味があります。",
        star:1
    },
    {
        name:"Python",
        description:"AIを用いた研究活動で使用しましたが、あまり手になじまないので得意ではありません。",
        star:1
    }
]

export default function Skills(){
    return (
        <div className="flex flex-col justify-center items-center">
            <h1 className="font-bold text-2xl my-10">Skils & Languages</h1>
            <div className="flex items-center justify-center">
                            {skills.map((skill)=>(
                                <Skill key={skill.name}{...skill} />
                            ))}
           </div>
        </div>
    )
}