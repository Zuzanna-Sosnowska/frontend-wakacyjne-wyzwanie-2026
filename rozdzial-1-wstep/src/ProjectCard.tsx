import MyCustomButton from "./MyCustomButton.tsx";

interface Technology {
    id: string; // np. UUID lub unikalny hash
    name: string;
}

interface ProjectCardProps {
    title: string;
    description: string;
    technologies: Technology[];
}

function ProjectCard(props: ProjectCardProps) {
    return (
    <>
        <h2>Tytuł: {props.title}</h2>
        <p>Opis zadania: {props.description}</p>
        <p>Technologie: {props.technologies.map((tech) => JSON.stringify(tech) + ", ")}</p>
        <p>Technologie: <ul>{props.technologies.map((tech) => <li>{"id: " + tech.id + ", nazwa: " + tech.name}</li>)}</ul></p>
        <MyCustomButton></MyCustomButton>
    </>
    );
}

export default ProjectCard
