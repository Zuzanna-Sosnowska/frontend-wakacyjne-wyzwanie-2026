import Image from "next/image";
import { Google_Sans } from 'next/font/google'
import { Cause } from 'next/font/google'


const googleSans = Google_Sans({
    subsets: ['latin'],
})

const cause = Cause({
    subsets: ['latin'],
})


interface TeamMemberCardProps {
    name: string;
    role: string;
    bio: string;
    skills: string[];
}

function TeamMemberCard(props: TeamMemberCardProps) {
    return (
            <div className={`flex flex-col-reverse bg-linear-to-r from-blue-900 to-blue-500 rounded-lg ${googleSans} sm:max-w-10/12 lg:max-w-1/2 m-5 p-5 sm:flex-row `}>
                <div className="pr-0 sm:pr-7 min-w-2/3">
                    <h1 className="text-center text-3xl font-bold">{props.name}</h1>
                    <h2 className={`text-center text-xl italic font-medium ${cause.className} mb-3`}>{props.role}</h2>
                    <p className="text-justify text-base mb-5">{props.bio}</p>
                    <div>
                        <h3 className="text-lg font-medium ">Umiejętności</h3>
                        <ul className="list-disc list-inside mb-5">
                            {props.skills.map((skill) => (
                                <li key={skill}>{skill}</li>
                            ))}
                        </ul>
                    </div>
                </div>
                <div className="flex items-center justify-center relative aspect-square object-cover mb-3">
                    <Image
                          className="w-full h-full object-cover"
                          src="/profile-picture.jpg"
                          alt="user avatar"
                          width={800}
                          height={800}
                          loading="eager"
                          priority
                        />
                </div>
            </div>
    );
}

export default TeamMemberCard