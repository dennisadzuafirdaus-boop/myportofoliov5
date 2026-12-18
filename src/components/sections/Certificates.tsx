import SectionBackground from "../ui/SectionBackground";
import AnimatedContent from "../ui/AnimatedContent";

const certificates = [
  {
    name: "MagangHub Kemnaker",
    description: "Internship program certificate for the IT Support role.",
    image: "/images/sertifikat/sertifikatMagangHub.webp",
  },
  {
    name: "Sertifikat Penghargaan RS Helsa",
    description: "Recognition for participation in the internship program.",
    image: "/images/sertifikat/sertifikatRsHelsa.webp",
  },
  {
    name: "Seminar Edutainment",
    description:
      "Tantangan dan Peluang di Era Transformasi Digital — 30 July 2025.",
    image: "/images/sertifikat/sertifikatSeminar.webp",
  },
  {
    name: "MERN Stack Course",
    description: "Certificate of completion from WPU Course.",
    image: "/images/sertifikat/sertifikatWpuCourse.webp",
  },
];

const Certificates = () => {
  return (
    <section
      id="certificates"
      className="relative scroll-mt-24 overflow-hidden bg-black px-5 py-20 sm:px-6 sm:py-24 lg:px-8"
    >
      <SectionBackground>
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16">
          <div className="mx-auto mb-14 max-w-3xl text-center">
            <p className="mb-3 text-sm font-medium uppercase tracking-[0.4em] text-blue-400">
              Credentials
            </p>
            <h2 className="text-4xl font-bold text-white md:text-5xl">
              My <span className="text-[#8FD0A8]">Certificates</span>
            </h2>
            <p className="mx-auto mt-5 max-w-2xl text-neutral-400">
              A selection of certificates recognizing my experience, learning,
              and participation.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
            {certificates.map((certificate, index) => (
              <AnimatedContent
                key={certificate.image}
                distance={36}
                duration={0.7}
                delay={index * 0.12}
                threshold={0.12}
                className="h-full"
              >
                <article className="group h-full overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] transition duration-300 hover:-translate-y-1 hover:border-[#8FD0A8]/40 hover:bg-white/[0.05] hover:shadow-xl hover:shadow-[#8FD0A8]/5">
                  <a
                    href={certificate.image}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`View ${certificate.name} certificate`}
                    className="block overflow-hidden bg-white p-3"
                  >
                    <img
                      src={certificate.image}
                      alt={certificate.name}
                      loading="lazy"
                      className="aspect-[4/3] w-full object-contain transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  </a>

                  <div className="p-5">
                    <h3 className="text-lg font-semibold text-white transition-colors group-hover:text-[#8FD0A8]">
                      {certificate.name}
                    </h3>
                    <p className="mt-2 text-sm leading-6 text-neutral-400">
                      {certificate.description}
                    </p>
                    <span className="mt-4 inline-block text-sm font-medium text-[#8FD0A8]">
                      View certificate <span aria-hidden="true">↗</span>
                    </span>
                  </div>
                </article>
              </AnimatedContent>
            ))}
          </div>
        </div>
      </SectionBackground>
    </section>
  );
};

export default Certificates;