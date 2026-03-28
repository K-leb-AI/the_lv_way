import Button from "../components/Button";
import useEmail from "../emailStore";

const NetworkSection = () => {
  const { setEmailMessage, setSubject } = useEmail();
  return (
    <section
      className="min-h-screen bg-[url('/network_bg.png')] netrwork-section px-10 lg:px-70 bg-no-repeat bg-cover bg-center relative"
      id="network"
    >
      <div className="relative z-1 pt-24 flex flex-col items-center">
        <h1 className="text-5xl font-bold text-white text-center md:w-1/2 network-title overflow-hidden mb-6">
          we want to
          <span className="text-accent"> work with you.</span>
        </h1>
        <p className="text-white/60 text-lg text-justify md:text-center w-full md:w-4/5">
          Liora Vita supports founders and creative entrepreneurs with business
          management, operations, and strategic partnership. We're building a
          trusted network of skilled professionals to join our team and grow
          with us. As part of our commitments to you, we promise a fair,
          competitive compensation, professional standards and support,
          long-term collaboration, and respect for African talent.
        </p>

        <div className="grid md:grid-cols-2 gap-4 mt-10 w-full md:w-4/5">
          <div className="px-12 py-10 bg-white w-full rounded-3xl">
            <h1 className="text-4xl font-bold mb-3">Virtual Assistant</h1>
            <p className="text-fg-2 mb-8">Operational Support Talent Pool</p>
            <p className="text-fg-2 mb-8 leading-8 ">
              We're building a trusted network of skilled Virtual Assistants to
              support our growing client base. You'll handle business
              management, administrative coordination, client support, and
              operations work from inbox and calendar management to project
              coordination, research, and process optimization.
            </p>
            <ul className="list-disc ml-7 mb-10">
              <li className="leading-10 text-fg-2">
                Inbox and calendar management
              </li>
              <li className="leading-10 text-fg-2">
                Client communication and coordination
              </li>
              <li className="leading-10 text-fg-2">
                Project and deadline tracking
              </li>
              <li className="leading-10 text-fg-2">
                Research and analysis support
              </li>
              <li className="leading-10 text-fg-2">
                Operations and workflow optimization
              </li>
            </ul>
            <a
              href="#contact"
              onClick={() => {
                setEmailMessage(
                  "I am interested in the Virtual Assistant position...",
                );
                setSubject("Application for Virtual Assistant position");
              }}
            >
              <Button
                title="Apply"
                style="bg-fg-1 text-white hover:bg-accent w-full py-5 font-bold"
              />
            </a>
          </div>
          <div className="px-12 py-10 bg-white w-full rounded-3xl">
            <h1 className="text-4xl font-bold mb-3">
              Associate Business Manager
            </h1>
            <p className="text-fg-2 mb-8">Client Relationship Training Track</p>
            <p className="text-fg-2 mb-8 leading-8">
              A structured pathway for organised, people-focused professionals
              seeking growth. This training track prepares you to manage full
              client relationships, including delivery coordination,
              accountability, and strategic collaboration, positioning you as a
              trusted partner in our clients' business success.
            </p>
            <ul className="list-disc ml-7 mb-10">
              <li className="leading-10 text-fg-2">
                Client relationship management
              </li>
              <li className="leading-10 text-fg-2">
                Delivery coordination and accountability
              </li>
              <li className="leading-10 text-fg-2">Strategic communication </li>
              <li className="leading-10 text-fg-2">
                Business process oversight
              </li>
              <li className="leading-10 text-fg-2">
                Career advancement opportunities
              </li>
            </ul>
            <a
              href="#contact"
              onClick={() => {
                setEmailMessage(
                  "I am interested in the Associate Business Manager position...",
                );
                setSubject("Application for Associate Business Manager");
              }}
            >
              <Button
                title="Apply"
                style="bg-fg-1 text-white hover:bg-accent w-full py-5 font-bold"
              />
            </a>
          </div>
        </div>
        <div className="flex gap-3 mt-10 items-center flex-col md:flex-row text-center">
          <p className="text-white">
            Ready to grow with Liora Vita? Apply today and join our trusted
            network.
          </p>
          <a
            href="#contact"
            onClick={() => {
              setEmailMessage(
                "I would like to apply for any network opportunities available.",
              );
              setSubject("Application for Network Opportunities");
            }}
          >
            <Button
              title="Join the Network"
              style="bg-white text-fg-1 hover:bg-accent hover:text-white"
            />
          </a>
        </div>
      </div>

      <div className="absolute w-full h-full top-0 left-0 bg-black/70 z-0" />
    </section>
  );
};

export default NetworkSection;
