import { Container } from "@/components/container";
import { Button } from "@/components/ui/button";
import { Sparkles } from "lucide-react";
import { Link } from "react-router-dom";



const HomePage = () => {
  return (
    <div className="bg-[#191f36]">
    <div className="flex w-full pb-24">
      <Container>
        <div className="my-8">
          <h2 className="text-3xl text-center md:text-left md:text-6xl">
            <span className="text-outline font-extrabold md:text-8xl">
              AI Superpower
            </span>
            <span className="text-[#262B40] font-extrabold">
              -A better way to
            </span>
            <br/>
            <span className="text-5xl text-center">
            build your interview skills and communication skills
            </span>

          </h2>
          <p className="mt-4 text-muted-foreground text-2xl">
            Boost your interview skills and increase your success rate with AI-driven insights.
            Discover a smarter way to prepare,practice, and stand out.

          </p>
        </div>

        <div className="flex w-full items-center justify-end md:px-12 md:py-3 gap-16">
          <p className="text-3xl font-semibold text-gray-900 text-center">
            250k+
            <span className="block text-xl text-muted-foreground font-normal">
              Offered Received
            </span>
          </p>

          <p className="text-3xl font-semibold text-gray-900 text-center">
            1.2M+
            <span className="block text-xl text-muted-foreground font-normal">
              Interview Aced
            </span>
          </p>

        </div>
        {/*image section*/}
        <div className="w-full mt-4 rounded-xl bg-gray-100 h-[420px] drop-shadow-sm">
          <img src="/assets/img/hero.jpg" alt="" className="w-full h-full object-cover"/>
          <div className="absolute top-4 left-4 px-4 py-2 rounded-md bg-white">
            Interview Copilot&copy;
          </div>
          <div className="hidden md:block absolute w-80 bottom-4 right-4 px-4 md:py-3 md:px-4 bg-white rounded-md">
            <h2 className="text-neutral-800 font-semibold ">Developer</h2>
            <p className="text-sm text-neutral-500 bg-white rounded-md w-full h-full">
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Numquam distinctio natus, quos voluptatibus magni sapiente.
            </p>

            <Button className="mt-3">
              Generate<Sparkles/>

            </Button>

          </div>

        </div>

      <div className="mt-32 mb-32 overflow-hidden w-full text-white">
        <div className="flex items-center gap-12 whitespace-nowrap animate-marquee-rtl">
        <img src="/assets/img/logo/firebase.png" className="h-12 md:h-16 w-auto text-white" />
        <img src="/assets/img/logo/meet.png" className="h-12 md:h-16 w-auto" />
        <img src="/assets/img/logo/microsoft.png" className="h-12 md:h-16 w-auto" />
        <img src="/assets/img/logo/react.png" className="h-12 md:h-16 w-auto" />
        <img src="/assets/img/logo/tailwindcss.png" className="h-12 md:h-16 w-auto" />
        <img src="/assets/img/logo/zoom.png" className="h-12 md:h-16 w-auto" />

        {/* duplicate for seamless loop */}
        <img src="/assets/img/logo/firebase.png" className="h-12 md:h-16 w-auto" />
        <img src="/assets/img/logo/meet.png" className="h-12 md:h-16 w-auto" />
        <img src="/assets/img/logo/microsoft.png" className="h-12 md:h-16 w-auto" />
        <img src="/assets/img/logo/react.png" className="h-12 md:h-16 w-auto" />
        <img src="/assets/img/logo/tailwindcss.png" className="h-12 md:h-16 w-auto" />
        <img src="/assets/img/logo/zoom.png" className="h-12 md:h-16 w-auto" />
      </div>
    </div>


    <div className="py-8 space-y-8 mb-2">
      <h2 className="traking-wide text-xl font-semibold text-white">
        Unleash your potential with personalized AI insights and targeted interview practice.

      </h2>
      <div className="grid grid-cols-1 md:grid-cols-5 gap-3">
        <div className="col-span-1 md:col-span-3">
          <img src="/assets/img/office.jpg" alt="" className="w-full max-h-96 rounded-md object-cover"/>

        </div>
        <div className="col-span-1 md:col-span-2 gap-10 max-h-96 min-h-96 w-full mt-48">
          <p className="text-center text-muted-foreground ml-10 text-white">
            Transform the way you prepare, gain cinfidence, 
            and boost your chances of landing your dream job. Let AI be your edge in today&apos;s competitive job market.

          </p>
          <Link to={"/generate"} className="w-full">
          <Button className="w-3/4 ml-14 mt-5">
          Generate <Sparkles className="ml-2"/>

          </Button>
          </Link>

        </div>

      </div>

    </div>







  </Container>
</div>
</div>
)
};

export default HomePage;