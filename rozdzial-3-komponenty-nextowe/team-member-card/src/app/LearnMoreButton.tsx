import Link from "next/link";


interface LearnMoreButtonProps{
    link: string;
}

function LearnMoreButton(props: LearnMoreButtonProps) {
    return (
        <div className="flex bg-blue-600 hover:bg-blue-500 rounded-lg p-3">
            <p className="text-justify text-base">
                <Link href={props.link}>Dowiedz się więcej</Link>
            </p>
        </div>
    );
}

export default LearnMoreButton;