import Image from "next/image";
import { Bell, CalendarDays, Check, CheckCircle2, CircleDashed, Drone, FileText, Mail, UserPlus, Wallet } from "lucide-react";
import type { Project } from "@/data/site";

const phones = {
  planner: ["planner-events", "planner-services"],
  vendor: ["vendor-dashboard", "vendor-inventory"],
  "vendor-android": ["vendor-android-payments", "vendor-android-services"],
};

function Preview({ visual }: Pick<Project, "visual">) {
  switch (visual) {
    case "planner":
    case "vendor":
    case "vendor-android":
      return phones[visual].map((image) => (
        <div className="phone" key={image}>
          <Image src={`/projects/${image}.webp`} alt="" unoptimized width={580} height={visual === "vendor-android" ? 1294 : 1256} />
        </div>
      ));
    case "momentum":
    case "utsav-web":
    case "nextframee":
    case "car-rental":
    case "planner-android":
      return (
        <>
          <Image className="cover" src={`/projects/${visual}.webp`} alt="" unoptimized fill
            loading={visual === "momentum" || visual === "nextframee" ? "eager" : "lazy"} />
          {visual === "utsav-web" && <span className="utsav-type">UTSAV</span>}
        </>
      );
    case "expenses":
      return (
        <div className="finance-preview">
          <div><Wallet /> Expense Tracker <b>AI</b><Bell /></div>
          <span>Total balance</span>
          <strong>₹48,250.00</strong>
          <svg viewBox="0 0 350 90" fill="none">
            <path d="M0 10H350M0 40H350M0 70H350" stroke="#e4e7e3" strokeDasharray="3 3" />
            <path pathLength="1" d="M0 72 20 68 36 74 65 51 77 56 97 37 111 45 125 40 143 57 163 52 172 42 192 45 213 28 229 31 243 18 258 24 272 18 283 25 307 13 325 18 347 4" stroke="#178257" strokeWidth="3" strokeLinejoin="round" />
          </svg>
          <div className="finance-months">Jan <span>Feb</span><span>Mar</span><span>Apr</span><span>May</span><span>Jun</span></div>
        </div>
      );
    case "workflow":
      return (
        <div className="flow-preview">
          <span><UserPlus /> New hire</span>
          <span><FileText /> Collect documents</span>
          <span><Mail /> Send welcome email</span>
        </div>
      );
    case "drone":
      return <div className="drone-preview"><span>Drone</span><Drone strokeWidth={1.1} /></div>;
    case "productivity":
      return ["day", "night"].map(mode => (
        <div className="tasks-preview" key={mode}>
          <CalendarDays />
          <strong>Today</strong>
          <span><CheckCircle2 />Plan sprint</span>
          <span><Check />Review designs</span>
          <span><CircleDashed />Test on device</span>
        </div>
      ));
  }
}

export function ProjectVisual({ project }: { project: Project }) {
  return (
    <div className={`visual ${project.visual}`} role="img" aria-label={project.imageLabel}>
      <div aria-hidden="true" className="preview">
        <Preview visual={project.visual} />
      </div>
    </div>
  );
}
