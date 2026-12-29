import { BlockRenderer } from "@/components/BlockRenderer";
// import { HeroSection } from "@/components/blocks/HeroSection";
// import { InfoBlock } from "@/components/blocks/InfoBlock";
import { getHomePage } from "@/data/loaders";
import { notFound } from "next/navigation";
export const instant = false;

const loader = async () => {
  const data = await getHomePage();
  if (!data) notFound();
  // console.log(data);
  // console.log("Spread", { ...data });

  return { ...data?.data };
};

const HomeRoute = async () => {
  const data = await loader();
  // console.log("HomeRoute data:", data);
  const blocks = data?.blocks || [];
  return (
    <div>
      {/* <h1>{data?.title}</h1>
      <p>{data?.description}</p> */}
      {/* <HeroSection {...blocks[0]} /> */}
      {/* <InfoBlock {...blocks[1]} />
      <InfoBlock {...blocks[2]} /> */}
      <BlockRenderer blocks={blocks} />
    </div>
  );
};

export default HomeRoute;
