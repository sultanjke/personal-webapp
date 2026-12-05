import { StaticImageData } from "next/image";
import Modal from "../ui/modal";
import WorkItemCard from "./WorkItemCard";
import WorkItemModalContent, { type WorkLabels } from "./WorkItemModalContent";
import { ScrollRevealItem } from "../ui/scroll-reveal";

type Category = "UI Design" | "Front End" | "Back End";

type Props = {
  title: string;
  subtitle: string;
  description: string;
  tools: string[];
  imgs: StaticImageData[];
  cardImg?: StaticImageData;
  cardImgs?: StaticImageData[];
  gridRow: string;
  gridColumn: string;
  className?: string;
  gradient: string;
  borderColor?: string;
  borderGradeintFrom: string;
  borderGradeintTo?: string;
  whatIDid: string[];
  categories?: Category[];
  linkToProject?: string;
  githubLink?: string;
  labels: WorkLabels;
  /** seconds the card waits before fading in, once scrolled into view */
  revealDelay?: number;
  /** caps the card's screenshot (a CSS length), for tall screenshots that would stretch the card */
  imgMaxHeight?: string;
};

export default function WorkItem({
  title,
  gridRow,
  gridColumn,
  className = "",
  imgs,
  cardImg,
  cardImgs,
  subtitle,
  description,
  tools,
  gradient,
  borderColor,
  borderGradeintFrom,
  borderGradeintTo,
  whatIDid,
  categories,
  linkToProject,
  githubLink,
  labels,
  revealDelay = 0,
  imgMaxHeight,
}: Props) {
  return (
    <ScrollRevealItem className={`${gridRow} ${gridColumn} `} delay={revealDelay}>
      <Modal
        trigger={
          <button type="button" className="h-full w-full text-left rd-3" aria-label={labels.openDetails}>
            <WorkItemCard
              {...{
                title,
                subtitle,
                className,
                gradient,
                borderColor,
                imgs,
                cardImg,
                cardImgs,
                borderGradeintFrom,
                borderGradeintTo,
                imgMaxHeight,
              }}
            />
          </button>
        }
      >
        <WorkItemModalContent
          {...{
            title,
            description,
            subtitle,
            tools,
            imgs,
            whatIDid,
            categories,
            linkToProject,
            githubLink,
            labels,
          }}
        />
      </Modal>
    </ScrollRevealItem>
  );
}
