import { createFileRoute } from "@tanstack/react-router";
import { PageShell } from "@/components/site/PageShell";
import { GraduationCap, Award, BookOpen } from "lucide-react";
import principal from "@/assets/images/principle.jpg";

export const Route = createFileRoute("/about/principal")({
  head: () => ({
    meta: [
      { title: "Our Principal — IIAT" },
      { name: "description", content: "Meet the Principal of the Imayam Institute of Agriculture & Technology." },
      { property: "og:title", content: "Our Principal — IIAT" },
      { property: "og:description", content: "Academic leadership at IIAT." },
    ],
  }),
  component: Principal,
});

function Principal() {
  return (
    <PageShell
      eyebrow="About Us"
      title="Our Principal"
      subtitle="Academic leadership grounded in research, teaching excellence and student mentorship."
      breadcrumbs={[{ label: "About", href: "/about" }, { label: "Our Principal" }]}
    >
      <div className="grid grid-cols-[38%_1fr] gap-4 sm:gap-6 lg:grid-cols-[500px_1fr] lg:gap-12 items-start">
        <div>
          <div className="rounded-3xl overflow-hidden shadow-glow border bg-card aspect-[4/4] grid place-items-center bg-gradient-soft">
            <img src={principal} alt="Principal" className="mx-auto h-full w-full object-cover" />
            <div className="text-center p-8">
              <div className="mt-6 font-display text-xl font-bold">Dr. P. Masilamani.,</div>
              {/* <div className="text-sm text-muted-foreground mt-1">Mobile No.: 9597927311</div> */}
              <div className="text-xs text-primary mt-1">Mail : deaniiat@tnau.ac.in</div>
            </div>
          </div>

          {/* <div className="mt-6 rounded-2xl border bg-card p-5 shadow-soft space-y-3 text-sm">
            <div className="flex items-start gap-3">
              <GraduationCap className="h-5 w-5 text-primary mt-0.5" />
              <span><strong>Ph.D.</strong> in Agronomy, TNAU Coimbatore</span>
            </div>
            <div className="flex items-start gap-3">
              <BookOpen className="h-5 w-5 text-primary mt-0.5" />
              <span>30+ years in teaching & research</span>
            </div>
            <div className="flex items-start gap-3">
              <Award className="h-5 w-5 text-primary mt-0.5" />
              <span>Multiple state & national awards</span>
            </div>
          </div> */}
        </div>

        <article className="space-y-5 text-foreground/85 leading-relaxed text-lg">
          <h2 className="font-display text-3xl font-bold text-foreground">About the Principal</h2>
          <p>
            Dr. P. Masilamani is an accomplished agricultural scientist, academician and institutional administrator with extensive experience in agricultural education, research and academic leadership. He holds a Ph.D. in Seed Science & Technology from Tamil Nadu Agricultural University (TNAU), along with an MBA in Marketing from Tamil Nadu Open University. His area of specialization is Seed Dormancy and Tree Seed Technology. He began his professional career as a Scientist at the Central Potato Research Institute (CPRI), Indian Council of Agricultural Research (ICAR), Shimla, Himachal Pradesh, during 1997. Subsequently, he joined Tamil Nadu Agricultural University, where he served in various academic capacities
          </p>
          <p>
            During his distinguished career at TNAU, he has served in several important academic and administrative positions, including Dean of Anbil Dharmalingam Agricultural College and Research Institute, Tiruchirappalli; Dean-in-Charge of Horticultural College and Research Institute for Women, Tiruchirappalli; Professor and Head of Department of Basic Engineering and Applied Sciences, Agricultural Engineering College and Research Institute, Kumulur and Director of the National Seed Research and Training Centre (NSRTC), Varanasi, under the Ministry of Agriculture and Farmers' Welfare,Government of India.
          </p>
          <p>
            His research contributions include 170 research publications, seven books, 33 book chapters and 51 popular articles and 65 papers presented at national and international conferences. His contributions extend to agricultural technology development, including three farm implements, three crop varieties, one seed propagation technology and four design patents. These developments reflect his commitment to translating scientific research into practical agricultural applications. He has also contributed to numerous research projects, technology development initiatives, seed research programmes and academic activities. His notable recognitions include the TNAU Best Researcher Award (2012), Best Seed Production Scientist Award (2014), Scientist of Excellence in Niche Area Award (2019) in recognition of his contributions to teak seed research and development,, Eminent Scientist Award (2024) and several other academic and research honours.
          </p>
          <p>
            Beyond his research and academic responsibilities, he has actively contributed to scientific committees, professional training programmes and the organization of national and international conferences. He has served as a member of the Academic Council, Board of Studies and Dean’s Committee of TNAU. He is also a Member of the Research Advisory Group of the Institute of Forest Genetics and Tree Breeding (IFGTB), ICFRE, Ministry of Environment, Forests and Climate Change, Government of India, Coimbatore, for the period 2026–2028. His international academic exposure includes visits to Israel and the Netherlands.
          </p>
          <p>
            With his extensive experience in agricultural science, research management, technology development and academic administration, Dr. P. Masilamani brings a wealth of knowledge and leadership to Imayam Institute of Agriculture & Technology, Thuraiyur. His vision is to strengthen agricultural education, encourage research and innovation, promote entrepreneurship and nurture competent, ethical and socially responsible agricultural graduates who can contribute to the sustainable development of Indian agriculture.
          </p>
          {/* <p className="font-display text-xl text-primary pt-4">
            <span className="font-bold">Dr. P. Kumar</span>
            <br />
            <span className="text-sm text-muted-foreground font-sans">Principal, IIAT</span>
          </p> */}
        </article>
      </div>
    </PageShell>
  );
}
