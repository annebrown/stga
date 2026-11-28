import Image from "next/image";

import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Gillies Grove: The Protection Myth",
  description: " Some believe that &quot;The Grove is protected&quot; - where does this come from and what evidence is there to support it?",
};

const BlogPage0037 = () => {
  return (
    <>
      <section className="pb-[60px] pt-[75px]">
      
        <div className="container">

            <div className=
                "mx-auto w-full px-4 md:w-8/12 lg:w-8/12 justify-center"
            >
                <div className="mb-5 flex flex-wrap items-center justify-between border-b border-body-color border-opacity-10 pb-4">
                    <div className="flex flex-wrap items-center">
                        <p className="text-base font-medium text-black">
                            November 28, 2026
                        </p>
                    </div>
                    <div className="mb-0">
                        <a
                        href="#0"
                        className="inline-flex items-center justify-center rounded-full bg-primary px-4 py-2 text-sm font-semibold text-black"
                        >
                            INFO
                        </a>
                    </div>
                </div>

          
                <p className="text-2xl">
                    <strong>Gillies Grove: The Protection Myth</strong>
                </p><br></br>
                <p 
                    className="mb-10 text-base font-bold leading-relaxed text-black sm:text-lg sm:leading-relaxed lg:text-base lg:leading-relaxed xl:text-lg xl:leading-relaxed text-justify"
                >
                    Some believe that &quot;The Grove is protected&quot; - where does this come from and what evidence is there to support it?
                </p>
                
                <div className="mb-8">
                    <Image
                        src="/images/blog/blog0037/cover.png"
                        alt="Forest with yellow foliage"
                        width="500"
                        height="444"
                        className="self-center mx-auto"
                    />
                </div>

                <p className="mb-8 text-justify">
                    As most of you reading this know, it is challenging to define the boundaries of The Grove because for generations, the people who live here have seen these lands as integrated. The Town of Arnprior designates the old-growth forest as a &apos;Significant Woodland&apos; in the Official Plan. This Significant Woodland extends beyond the boundaries of the Nature Conservancy of Canada&apos;s Gillies Grove Nature Reserve. Next to the Significant Woodland lies a wetland that is designated as a &apos;Natural Heritage Feature&apos; (1 of 11 identified). The Official Plan states that this “creek habitat provides valuable extension and diversity to Grove habitats”. In 2024, the section closer to Division St. was conditionally approved to become housing, and prior to that the other half was used to develop the nursing homes.
                </p>
                
             
                <p className="mb-8 text-justify">
                    Perhaps many assume The Grove, or at least the NCC land, is zoned Environmentally Protected. This assumption is incorrect. The current zoning of the NCC land is Open Space, which allows for conservation use, parks and stormwater management ponds.
                </p>

                <p className="mb-8 text-justify">
                    With development encroaching on the old-growth forest there has been: significant tree loss from wind thrust, loss of habitat, and irreversible damage to the water levels. There were once streams that flowed through the forest and the vernal pool that was used as breeding habitat for amphibians has dried up. Invasive species are also becoming more problematic with this encroachment. All of these factors have led to increased pressure on this dwindling ecosystem. How much more can it take?
                </p>

                <p className="mb-8 text-justify">
                    If we limit the vision of The Grove to the property lines of the NCC land, we risk the complete isolation of its flora, fauna and fungi. Imagine your chances of survival if you had to stay in your home without access to any basic necessities. If we continue to chip away at The Grove and the adjacent habitats that support its inhabitants the future looks grim.
                </p>
                <p className="mb-8 text-justify">
                    Let&apos;s start talking about The Grove as an endangered old-growth ecosystem, which currently has insufficient safeguards in place to ensure its survival for future generations.
                </p>

                 <div className="mb-2 mx-auto inline-block w-full">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-center">

                        <div>
                            <Image
                                src="/images/blog/blog0037/1.png"
                                alt="Autumn forest"
                                width="375"
                                height="500"
                                className="self-center mx-auto"
                            />
                        </div>

                        <div>
                            <Image
                                src="/images/blog/blog0037/2.png"
                                alt="Yellow foliage in the forest"
                                width="375"
                                height="500"
                                className="self-center mx-auto"
                            />
                        </div>
                    </div>
                </div>

                <p className="pt-8  pb-8 text-center text-2xl weight-bold text-[#165D8F] ">
                    Together we can find a better way!
                </p>




            </div>
        </div>

      </section>

    </>
  );
};

export default BlogPage0037;
