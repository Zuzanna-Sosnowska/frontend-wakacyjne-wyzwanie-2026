import TeamMemberCard from "@/app/TeamMemberCard";
import LearnMoreButton from "@/app/LearnMoreButton"


export default function Home() {
  return (
      <div className="flex flex-row min-h-screen items-center justify-center">
          <TeamMemberCard
              bio={"Hej, tutaj Zuzia. Nie wiem co dać w tym przykładowym bio. Przydałoby się tu zdecydowanie więcej treści."}
              name={"Zuzanna Sosnowska"}
              role={"uczestniczka Letniego Wyzwania Solvro"}
              skills={["Żonglowanie", "Gwizdanie", "Gra na skrzypcach"]}>
          </TeamMemberCard>

          <LearnMoreButton
              link={"https://solvro.pwr.edu.pl/pl/"}>
          </LearnMoreButton>
      </div>
  );
}
