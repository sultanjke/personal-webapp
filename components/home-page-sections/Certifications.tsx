import Image, { getImageProps } from "next/image";
import CERTIFICATIONS_DATA from "@/constants/CERTIFICATIONS_DATA";
import Icon from "../ui/Icon";
import GradientMask from "../ui/GradientMask";
import { LinkPreview } from "../ui/link-preview";
import Modal from "../ui/modal";
import SkillChips from "../ui/SkillChips";
import Space from "../ui/Space";
import BluredCircle from "./BluredCircle";

const PREVIEW_BOX = 240;

export default function Certifications() {
  return (
    <section className="relative">
      <BluredCircle radius={200} top="20%" left="5%" color="c-purple2" blur="200px" />
      <BluredCircle radius={250} top="10rem" left="80%" color="c-pink1 opacity-50" blur="200px" />

      <div className="mx-auto max-w-page">
        <h2 className="H1" id="certifications">
          Certificates
        </h2>
        <Space size="h-8" />
        <ul role="list" className="list-none list-disc-outside pt-4 b-l-2 b-transparent relative">
          <GradientMask
            className="absolute -top-5% -bottom-5% -left-2px -z-1"
            direction="to bottom"
            transparencyStops={[
              [0, 0],
              [10, 100],
              [90, 100],
              [100, 0],
            ]}
          >
            <div className="w-2px b-base5A b-dashed b-l-2 h-full"></div>
          </GradientMask>
          {Object.entries(CERTIFICATIONS_DATA).map(([key, item]) => (
            <CertificationItem key={key} {...item} />
          ))}
        </ul>
      </div>
    </section>
  );
}

function CertificationItem({
  title,
  issuer,
  issued,
  image,
  skills,
}: (typeof CERTIFICATIONS_DATA)[string]) {
  // hover preview: the certificate scaled to fit a 240px box, served small by the image optimizer
  const previewScale = PREVIEW_BOX / Math.max(image.width, image.height);
  const previewWidth = Math.round(image.width * previewScale);
  const previewHeight = Math.round(image.height * previewScale);
  const previewSrc = getImageProps({ src: image, alt: "", width: previewWidth, height: previewHeight }).props.src;

  return (
    <li className="-ml-1.75 flex gap-2">
      <div className="w-3 h-3 bg-[#5a6169] rd-1 shrink-0 grow-0"></div>
      <div className="pis-2">
        <h3 className="">
          <div className="H5 line-height-0.8 tracking-wide">{title}</div>
          <Space size="h-1" />
          <div className="flex flex-wrap items-baseline tracking-wide">
            <div className="font-content c-base11 mie-2">{issuer}</div>
            <div className="c-base11 fs-sm whitespace-nowrap">• {issued}</div>
          </div>
        </h3>

        <Modal
          title={title}
          trigger={
            <LinkPreview
              isStatic
              imageSrc={previewSrc}
              width={previewWidth}
              height={previewHeight}
              className="mt-5 w-fit flex items-center gap-1 hover:underline text-white py-1 px-3 text-xs b-1 b-base5A rd-1"
            >
              View certificate
              <Icon name="bf-i-ph-arrow-up-right" />
            </LinkPreview>
          }
        >
          <p className="c-base11 fs-sm mt-1">
            {issuer} • {issued}
          </p>
          <div className="h-5"></div>
          <Image
            src={image}
            alt={`${title} certificate`}
            sizes="(max-width: 832px) 90vw, 760px"
            placeholder="blur"
            className="block w-auto h-auto max-w-full max-h-[70vh] mx-auto rd-2"
          />
        </Modal>
        <SkillChips skills={skills} className="mt-4" />

        <Space size="h-10" />
      </div>
    </li>
  );
}
