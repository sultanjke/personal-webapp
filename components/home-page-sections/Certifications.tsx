import Image from "next/image";
import CERTIFICATIONS_DATA from "@/constants/CERTIFICATIONS_DATA";
import LogoCard from "../ui/LogoCard";
import SkillChips from "../ui/SkillChips";
import Space from "../ui/Space";
import BluredCircle from "./BluredCircle";

export default function Certifications() {
  return (
    <section className="relative" suppressHydrationWarning>
      <BluredCircle radius={200} top="20%" left="5%" color="c-purple2" blur="200px" />
      <BluredCircle radius={250} top="10rem" left="80%" color="c-pink1 opacity-50" blur="200px" />

      <div className="mx-auto max-w-page">
        <h2 className="H1" id="certifications">
          Certificates
        </h2>
        <Space size="h-8" />
        <ul role="list" className="list-none grid grid-cols-2 gap-2 sm:gap-3">
          {Object.entries(CERTIFICATIONS_DATA).map(([key, { title, issued, image, logo, skills }]) => (
            // the modal shows the certificate itself and its skills
            <LogoCard
              key={key}
              logo={logo}
              label={title}
              title={title}
              meta={issued.replace(/^Issued /, "")}
              ariaLabel={`View ${title} certificate`}
              watermark
            >
              <p className="c-base11 fs-sm mt-1">{issued}</p>
              <div className="h-5"></div>
              <Image
                src={image}
                alt={`${title} certificate`}
                sizes="(max-width: 832px) 90vw, 760px"
                placeholder="blur"
                className="block w-auto h-auto max-w-full max-h-[60vh] mx-auto rd-2"
              />
              <SkillChips skills={skills} className="mt-5" />
            </LogoCard>
          ))}
        </ul>
      </div>
    </section>
  );
}
